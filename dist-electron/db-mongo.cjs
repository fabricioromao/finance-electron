// electron/db-mongo.cjs
const path = require("node:path")
const { MongoClient, ObjectId } = require("mongodb")
const dotenv = require("dotenv")

// Carrega variáveis de ambiente do .env na raiz do projeto
dotenv.config({
  path: path.join(__dirname, "..", ".env"),
})

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB_NAME || "finance_electron"

if (!uri) {
  console.error("[db-mongo] MONGODB_URI não definido no .env")
}

let client = null
let db = null
let indexesCreated = false

async function init() {
  if (db) return db

  if (!client) {
    client = new MongoClient(uri, {
      // opções padrão seguras
      maxPoolSize: 10,
    })
  }

  if (!client.topology || !client.topology.isConnected()) {
    await client.connect()
  }

  db = client.db(dbName)

  // Criar índices equivalentes aos do SQLite (apenas uma vez)
  if (!indexesCreated) {
    await Promise.all([
      db
        .collection("titulos")
        .createIndex({ documento: 1, destino_codigo: 1 }, { unique: true }),
      db
        .collection("titulo_state")
        .createIndex({ documento: 1, destino_codigo: 1 }, { unique: true }),
      db
        .collection("cliente_taxas")
        .createIndex({ cliente_documento: 1 }, { unique: true }),
      db.collection("app_meta").createIndex({ key: 1 }, { unique: true }),
    ]).catch((err) => {
      console.error("[db-mongo] Erro ao criar índices:", err)
    })

    indexesCreated = true
  }

  return db
}

// No Mongo não precisamos persistir manualmente,
// mas mantenho a assinatura para compatibilidade.
function persist() {
  // noop
}

// ============ ingest_files ============

async function insertIngest(filename, sha256) {
  const db = await init()
  const res = await db.collection("ingest_files").insertOne({
    filename,
    sha256,
    imported_at: new Date().toISOString(),
  })
  // retorna como "id" (string), compatível com sua expectativa de id
  return res.insertedId.toString()
}

// ============ TÍTULOS ============

async function upsertTitulosBulk(rows = []) {
  if (!rows.length) return { imported: 0 }
  const db = await init()
  const col = db.collection("titulos")

  const cols = [
    "cliente_id",
    "cliente_nome",
    "cliente_documento",
    "documento",
    "comprovante",
    "descricao",
    "destino_codigo",
    "destino_nome",
    "moeda",
    "cambio_fatura",
    "valor_bruto_original",
    "valor_bruto_local",
    "valor_liquido",
    "retencao_contratual",
    "retencao_csll",
    "retencao_ir",
    "dif_cambio",
    "valor_local_na_emissao",
    "dif_valoracao_local",
    "tc_reval",
    "tc_registro",
    "valor_ml_data_registro",
    "dif_valoracao",
    "valor_atual",
    "data_emissao",
    "data_vencimento",
    "data_transacao",
    "dias_atraso",
    "meses_atraso",
    "aging_dias",
    "faixa_atraso",
    "fator",
    "pmr_cliente",
    "mes",
    "transacao_contabil",
    "codigo_conta",
    "registro_fiscal",
    "status_planilha",
    "status",
    "responsavel",
    "origem_arquivo_id",
    "observacao",
    "id_centro_padre",
    "centro_padre",
    "paid_at",
  ]

  const nn = (v) => {
    if (v === undefined || v === null) return null
    if (typeof v === "number" && !Number.isFinite(v)) return null
    return v
  }

  const bulkOps = rows.map((r) => {
    const doc = {}
    for (const c of cols) {
      if (c === "destino_codigo") doc[c] = r.destino_codigo ?? ""
      else doc[c] = nn(r[c])
    }
    return {
      updateOne: {
        filter: {
          documento: nn(r.documento),
          destino_codigo: r.destino_codigo ?? "",
        },
        update: { $set: doc },
        upsert: true,
      },
    }
  })

  if (bulkOps.length) {
    await col.bulkWrite(bulkOps, { ordered: false })
  }

  return { imported: rows.length }
}

// Versão “fake” do queryAll, só para manter a assinatura do módulo antigo.
// Ninguém fora daqui deveria estar chamando isso diretamente.
async function queryAll() {
  throw new Error(
    "queryAll não é suportado no driver Mongo; use funções específicas."
  )
}

async function listTitulos({
  q = "",
  offset = 0,
  limit = 50,
  sortBy = "id",
  sortDir = "desc",
} = {}) {
  const db = await init()
  const colTitulos = db.collection("titulos")

  const allowedSort = new Set([
    "id",
    "status",
    "cliente_nome",
    "documento",
    "destino_codigo",
    "valor_bruto_local",
    "valor_liquido",
    "data_vencimento",
    "paid_at",
  ])
  if (!allowedSort.has(sortBy)) sortBy = "id"

  const direction = sortDir === "asc" ? 1 : -1

  const sortMap = {
    id: { _id: direction },
    cliente_nome: { cliente_nome: direction },
    documento: { documento: direction },
    destino_codigo: { destino_codigo: direction },
    valor_bruto_local: { valor_bruto_local: direction },
    valor_liquido: { valor_liquido: direction },
    data_vencimento: { data_vencimento: direction },
    status: { status_final: direction },
    paid_at: { paid_at: direction },
  }
  const sort = sortMap[sortBy] || { _id: direction }

  const query = {}
  if (q) {
    const like = new RegExp(String(q).trim(), "i")
    query.$or = [{ cliente_nome: like }, { documento: like }]
  }

  // Totais
  const [totaisAgg] = await colTitulos
    .aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          total_registros: { $sum: 1 },
          total_bruto_local: { $sum: { $ifNull: ["$valor_bruto_local", 0] } },
          total_liquido: { $sum: { $ifNull: ["$valor_liquido", 0] } },
        },
      },
    ])
    .toArray()

  const totals = {
    total_registros: totaisAgg?.total_registros || 0,
    total_bruto_local: totaisAgg?.total_bruto_local || 0,
    total_liquido: totaisAgg?.total_liquido || 0,
  }

  // Página + join em titulo_state
  const rows = await colTitulos
    .aggregate([
      { $match: query },
      {
        $lookup: {
          from: "titulo_state",
          let: { doc: "$documento", dest: "$destino_codigo" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$documento", "$$doc"] },
                    {
                      $or: [
                        { $eq: ["$destino_codigo", "$$dest"] },
                        {
                          $and: [
                            { $eq: ["$destino_codigo", ""] },
                            { $eq: ["$$dest", null] },
                          ],
                        },
                      ],
                    },
                  ],
                },
              },
            },
          ],
          as: "state",
        },
      },
      {
        $addFields: {
          state: { $arrayElemAt: ["$state", 0] },
          status_final: {
            $ifNull: ["$state.status", { $ifNull: ["$status", "PENDENTE"] }],
          },
          observacao: "$state.observacao",
          paid_at: "$state.paid_at",
        },
      },
      { $sort: sort },
      { $skip: Number(offset) },
      { $limit: Number(limit) },
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" }, // <<<<<<<<<< AQUI: id sempre string
          cliente_nome: 1,
          documento: 1,
          destino_codigo: 1,
          valor_bruto_local: 1,
          valor_liquido: 1,
          data_vencimento: 1,
          status_final: 1,
          observacao: 1,
          paid_at: 1,
        },
      },
    ])
    .toArray()

  return { rows, totals }
}

async function getTituloById(id) {
  const db = await init()
  const colTitulos = db.collection("titulos")

  let objId
  try {
    objId = new ObjectId(String(id))
  } catch (e) {
    console.error("[db-mongo] getTituloById: id inválido", id, e)
    return null
  }

  const [row] = await colTitulos
    .aggregate([
      { $match: { _id: objId } },
      {
        $lookup: {
          from: "titulo_state",
          let: { doc: "$documento", dest: "$destino_codigo" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$documento", "$$doc"] },
                    {
                      $or: [
                        { $eq: ["$destino_codigo", "$$dest"] },
                        {
                          $and: [
                            { $eq: ["$destino_codigo", ""] },
                            { $eq: ["$$dest", null] },
                          ],
                        },
                      ],
                    },
                  ],
                },
              },
            },
          ],
          as: "state",
        },
      },
      {
        // MESMA lógica da listagem:
        $addFields: {
          state: { $arrayElemAt: ["$state", 0] },
          status_final: {
            $ifNull: ["$state.status", { $ifNull: ["$status", "PENDENTE"] }],
          },
          observacao_state: "$state.observacao",
          paid_at_state: "$state.paid_at",
          observacao_updated_at: "$state.updated_at",
        },
      },
      {
        $project: {
          state: 0, // esconde array cru
        },
      },
    ])
    .toArray()

  if (!row) return null

  // id como string para o front
  row.id = row._id.toString()
  delete row._id

  return row
}

// ============ titulo_state ============

async function upsertTituloState({
  documento,
  destino_codigo,
  status,
  observacao,
  paid_at,
}) {
  if (!documento) return
  const db = await init()
  await db.collection("titulo_state").updateOne(
    {
      documento,
      destino_codigo: destino_codigo || "",
    },
    {
      $set: {
        status: status ?? "PENDENTE",
        observacao: observacao ?? null,
        paid_at: paid_at ?? null,
        updated_at: new Date().toISOString(),
      },
    },
    { upsert: true }
  )
}

async function getTituloState({ documento, destino_codigo }) {
  const db = await init()
  const row = await db.collection("titulo_state").findOne({
    documento,
    destino_codigo,
  })
  if (!row) return null
  delete row._id
  return row
}

// ============ app_meta ============

async function setMeta(key, value) {
  const db = await init()
  await db.collection("app_meta").updateOne(
    { key },
    {
      $set: {
        value,
        updated_at: new Date().toISOString(),
      },
    },
    { upsert: true }
  )
}

async function getMeta(key) {
  const db = await init()
  const row = await db.collection("app_meta").findOne({ key })
  if (!row) return null
  return { value: row.value, updated_at: row.updated_at }
}

// ============ markOverduePendentes ============

async function markOverduePendentes(todayIso) {
  const db = await init()
  const colTitulos = db.collection("titulos")
  const colState = db.collection("titulo_state")

  // 1) Busca títulos vencidos + eventual estado em titulo_state
  const docs = await colTitulos
    .aggregate([
      {
        $match: {
          data_vencimento: { $lt: todayIso }, // "YYYY-MM-DD"
        },
      },
      {
        $lookup: {
          from: "titulo_state",
          let: { doc: "$documento", dest: "$destino_codigo" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$documento", "$$doc"] },
                    {
                      $or: [
                        { $eq: ["$destino_codigo", "$$dest"] },
                        {
                          $and: [
                            { $eq: ["$destino_codigo", ""] },
                            { $eq: ["$$dest", null] },
                          ],
                        },
                      ],
                    },
                  ],
                },
              },
            },
          ],
          as: "state",
        },
      },
      {
        $addFields: {
          state: { $arrayElemAt: ["$state", 0] },
          status_raw: {
            $ifNull: [
              "$state.status", // prioridade: estado manual
              { $ifNull: ["$status", "PENDENTE"] }, // senão, campo do título
            ],
          },
        },
      },
      {
        $project: {
          _id: 0,
          documento: 1,
          destino_codigo: { $ifNull: ["$destino_codigo", ""] },
          status_raw: 1,
        },
      },
    ])
    .toArray()

  // Helpers em JS (tolerante a sujeira)
  const toStatus = (s) => {
    if (s === undefined || s === null) return "PENDENTE"
    if (Array.isArray(s)) s = s[0]
    const txt = String(s).trim()
    if (!txt) return "PENDENTE"
    return txt.toUpperCase()
  }

  const isProtected = (s) => {
    const k = toStatus(s)
    return (
      k === "PAGO" ||
      k === "CANCELADA" ||
      k === "COBRANÇA" ||
      k === "COBRANCA" || // caso sem acento
      k === "JURÍDICO" ||
      k === "JURIDICO"
    )
  }

  // 2) Vão virar ATRASADO: todos vencidos que NÃO estão em estado protegido
  const toUpdate = docs.filter((d) => !isProtected(d.status_raw))

  if (!toUpdate.length) {
    await setMeta(
      "last_overdue_run",
      JSON.stringify({
        at: new Date().toISOString(),
        updated: 0,
        date_cut: todayIso,
      })
    )
    return { updated: 0 }
  }

  // 3) Marca como ATRASADO em titulo_state
  const bulkOps = toUpdate.map((k) => ({
    updateOne: {
      filter: {
        documento: k.documento,
        destino_codigo: k.destino_codigo ?? "",
      },
      update: {
        $set: {
          status: "ATRASADO",
          updated_at: new Date().toISOString(),
        },
      },
      upsert: true,
    },
  }))

  let updated = 0
  if (bulkOps.length) {
    const res = await colState.bulkWrite(bulkOps, { ordered: false })
    updated = (res.modifiedCount || 0) + (res.upsertedCount || 0)
  }

  // 4) Salva meta de último processamento
  await setMeta(
    "last_overdue_run",
    JSON.stringify({
      at: new Date().toISOString(),
      updated,
      date_cut: todayIso,
    })
  )

  return { updated }
}

// ============ cliente_taxas ============

async function upsertClienteTaxa({
  cliente_id = null,
  cliente_documento,
  cliente_nome = null,
  csll_pct = null,
  ir_pct = null,
}) {
  if (!cliente_documento) throw new Error("cliente_documento é obrigatório")

  const db = await init()
  await db.collection("cliente_taxas").updateOne(
    { cliente_documento: String(cliente_documento) },
    {
      $set: {
        cliente_id,
        cliente_documento: String(cliente_documento),
        cliente_nome,
        csll_pct: csll_pct != null ? Number(csll_pct) : null,
        ir_pct: ir_pct != null ? Number(ir_pct) : null,
        updated_at: new Date().toISOString(),
      },
    },
    { upsert: true }
  )

  return { ok: true }
}

async function getClienteTaxa(cliente_documento) {
  const db = await init()
  const row = await db.collection("cliente_taxas").findOne({
    cliente_documento: String(cliente_documento),
  })
  if (!row) return null
  delete row._id
  return row
}

async function listClienteTaxas({ q = "", offset = 0, limit = 50 } = {}) {
  const db = await init()
  const col = db.collection("cliente_taxas")

  const filter = {}
  if (q) {
    const like = new RegExp(String(q).trim(), "i")
    filter.$or = [{ cliente_documento: like }, { cliente_nome: like }]
  }

  const total = await col.countDocuments(filter)
  const rows = await col
    .find(filter)
    .sort({ cliente_nome: 1 })
    .skip(Number(offset))
    .limit(Number(limit))
    .toArray()

  // normaliza id
  const normalized = rows.map((r) => {
    r.id = r._id
    delete r._id
    return r
  })

  return { rows: normalized, total }
}

// ============ listClientesDistinct ============

async function listClientesDistinct({ q = "", limit = 100 } = {}) {
  const db = await init()
  const col = db.collection("titulos")

  const filter = {}
  if (q) {
    const like = new RegExp(String(q).trim(), "i")
    filter.$or = [{ cliente_nome: like }, { cliente_documento: like }]
  }

  const rows = await col
    .aggregate([
      { $match: filter },
      {
        $group: {
          _id: {
            doc: "$cliente_documento",
            nome: "$cliente_nome",
          },
        },
      },
      {
        $project: {
          _id: 0,
          cliente_documento: "$_id.doc",
          cliente_nome: "$_id.nome",
        },
      },
      { $sort: { cliente_nome: 1 } },
      { $limit: Number(limit) },
    ])
    .toArray()

  return rows
}

// ============ manutenção ============

async function truncateTables({ keepState = false } = {}) {
  const db = await init()
  await db.collection("titulos").deleteMany({})
  await db.collection("ingest_files").deleteMany({})
  if (!keepState) {
    await db.collection("titulo_state").deleteMany({})
  }
}

async function hardResetFile() {
  const db = await init()
  await Promise.all([
    db.collection("titulos").deleteMany({}),
    db.collection("ingest_files").deleteMany({}),
    db.collection("titulo_state").deleteMany({}),
    db.collection("app_meta").deleteMany({}),
    db.collection("cliente_taxas").deleteMany({}),
  ])
}

module.exports = {
  init,
  persist,

  insertIngest,
  upsertTitulosBulk,

  queryAll,
  listTitulos,
  getTituloById,

  truncateTables,
  hardResetFile,

  upsertTituloState,
  getTituloState,
  setMeta,
  getMeta,
  markOverduePendentes,

  upsertClienteTaxa,
  getClienteTaxa,
  listClienteTaxas,
  listClientesDistinct,
}

const { ipcMain } = require("electron")
const crypto = require("node:crypto")
const { insertIngest, upsertTitulosBulk } = require("./db-mongo.cjs")

// ---------- helpers ----------
function num(x) {
  if (x === undefined || x === null || x === "") return null
  if (typeof x === "number" && Number.isFinite(x)) {
    return Math.abs(x) > 1e10 ? null : x
  }

  let s = String(x).trim()
  if (!s) return null
  s = s
    .replace(/\s+/g, "")
    .replace(/[Rr]\$?/g, "")
    .replace(/[^\d,.\-]/g, "")

  if (!s || s === "-") return null

  const lastComma = s.lastIndexOf(",")
  const lastDot = s.lastIndexOf(".")
  if (lastComma > lastDot) {
    s = s.replace(/\./g, "").replace(",", ".")
  } else {
    s = s.replace(/,/g, "")
  }

  const n = Number(s)
  if (!Number.isFinite(n)) return null
  return Math.abs(n) > 1e10 ? null : n
}

function int(x) {
  const n = num(x)
  return n === null ? null : Math.trunc(n)
}

function str(x) {
  if (x === undefined || x === null) return null
  const s = String(x).trim()
  return s === "" ? null : s
}

function toISODate(x) {
  if (x === undefined || x === null || x === "") return null

  if (x instanceof Date && !isNaN(x)) {
    const d = new Date(Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()))
    return d.toISOString().slice(0, 10)
  }

  const s = String(x).trim()

  let m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/)
  if (m) {
    let [, d, mo, y] = m
    if (y.length === 2) y = "20" + y
    const dt = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d)))
    return isNaN(dt) ? null : dt.toISOString().slice(0, 10)
  }

  m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (m) {
    const [, y, mo, d] = m
    const dt = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d)))
    return isNaN(dt) ? null : dt.toISOString().slice(0, 10)
  }

  const digits = s.replace(/[^\d]/g, "")
  if (digits && /^\d{5,6}$/.test(digits)) {
    const excel = Number(digits)
    if (excel > 10000 && excel < 70000) {
      const epoch = Date.UTC(1899, 11, 30)
      const dt = new Date(epoch + excel * 86400000)
      return isNaN(dt) ? null : dt.toISOString().slice(0, 10)
    }
  }

  const t = Date.parse(s)
  if (Number.isFinite(t)) {
    const d = new Date(t)
    const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
    return dt.toISOString().slice(0, 10)
  }

  return null
}

// ---------- mapeamento ----------
function mapRow(r) {
  return {
    cliente_id: int(r["IdCliente"]),
    cliente_nome: str(r["NombreCliente"]),
    cliente_documento: str(r["DocumentoCliente"]),

    documento: str(r["NotaFiscalLegal"]),
    comprovante: str(r["Comprobante"]),
    descricao: str(r["Concepto"]),

    destino_codigo: str(r["CodigoDestino"] || ""),
    destino_nome: str(r["NombreDestino"]),

    moeda: str(r["Moneda"]),
    cambio_fatura: num(r["Tipo de Cambio Factura"]),

    valor_bruto_original: num(r["ImportePendienteOriginal"]),
    valor_bruto_local: num(r["ImportePendienteLocal"]),
    valor_liquido: num(r["Valor Líquido"]),

    retencao_contratual: num(r["Retenção Contratual"]),
    retencao_csll: num(r["CSLL"]),
    retencao_ir: num(r["IR"]),

    dif_cambio: num(r["DiferenciaCambio"]),
    valor_local_na_emissao: num(r["ImportePendienteLocalFechaFactura"]),
    dif_valoracao_local: num(r["DiferenciaValoracionLocal"]),
    tc_reval: num(r["TCRevaluo"]),
    tc_registro: num(r["TC Registro"]),
    valor_ml_data_registro: num(r["Importe Fra ML a fecha Registro"]),
    dif_valoracao: num(r["Diferencia Valoracion"]),

    data_emissao: toISODate(r["FechaFactura"]),
    data_vencimento: toISODate(r["FechaVencimiento"]),
    data_transacao: toISODate(r["FechaTransaccion"]),

    dias_atraso: int(r["AntiguedadDia"]),
    meses_atraso: int(r["AntiguedadMes"]),
    aging_dias: int(r["Aging (em dias)"]),
    faixa_atraso: str(r["Faixas"]),
    fator: num(r["Fator"]),
    pmr_cliente: num(r["PMR x Cliente"]),
    mes: str(r["mês"]),

    transacao_contabil: str(r["TransaccionContable"]),
    codigo_conta: str(r["CodigoCuenta"]),
    registro_fiscal: str(r["RegistroFiscal"]),

    id_centro_padre: int(r["IdCentroPadre"]),
    centro_padre: str(r["CentroPadre"]),

    status_planilha: str(r["Situação"]),
    status: "PENDENTE",

    responsavel: str(r["Responsável"]),
    observacao: str(r["Observación"]),
  }
}

// sanitiza valores antes de mandar pro bulk
function sanitizeRow(o) {
  const out = {}
  for (const k in o) {
    const v = o[k]
    if (v === undefined || v === null) out[k] = null
    else if (typeof v === "number" && !Number.isFinite(v)) out[k] = null
    else out[k] = v
  }
  return out
}

// ---------- IPC ----------
ipcMain.handle("import:saveRows", async (_evt, { filename, rows }) => {
  // agora tudo é async, inclusive insertIngest e upsertTitulosBulk
  const sha256 = crypto
    .createHash("sha256")
    .update(JSON.stringify(rows))
    .digest("hex")

  const origemId = await insertIngest(filename, sha256)

  const mapped = rows.map((r) =>
    sanitizeRow({
      ...mapRow(r),
      origem_arquivo_id: origemId,
    })
  )

  const result = await upsertTitulosBulk(mapped)
  const imported = result?.imported ?? mapped.length

  return { ok: true, imported, origemId }
})

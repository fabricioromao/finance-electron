// src/db/schema.ts
import {
  sqliteTable,
  text,
  integer,
  real,
  uniqueIndex,
} from "drizzle-orm/sqlite-core"
import { sql } from "drizzle-orm"

/* =========================================
   Histórico de arquivos importados
========================================= */
export const ingestFiles = sqliteTable("ingest_files", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  filename: text("filename").notNull(),
  sha256: text("sha256"),
  importedAt: text("imported_at").default(sql`CURRENT_TIMESTAMP`),
})

/* =========================================
   Títulos (colunas principais da planilha)
========================================= */
export const titulos = sqliteTable(
  "titulos",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),

    cliente_id: integer("cliente_id"),
    cliente_nome: text("cliente_nome"),
    cliente_documento: text("cliente_documento"),

    documento: text("documento"),
    comprovante: text("comprovante"),
    descricao: text("descricao"),

    destino_codigo: text("destino_codigo"),
    destino_nome: text("destino_nome"),

    moeda: text("moeda"),
    cambio_fatura: real("cambio_fatura"),

    valor_bruto_original: real("valor_bruto_original"),
    valor_bruto_local: real("valor_bruto_local"),
    valor_liquido: real("valor_liquido"),

    retencao_contratual: real("retencao_contratual"),
    retencao_csll: real("retencao_csll"),
    retencao_ir: real("retencao_ir"),

    dif_cambio: real("dif_cambio"),
    valor_local_na_emissao: real("valor_local_na_emissao"),
    dif_valoracao_local: real("dif_valoracao_local"),
    tc_reval: real("tc_reval"),
    tc_registro: real("tc_registro"),
    valor_ml_data_registro: real("valor_ml_data_registro"),
    dif_valoracao: real("dif_valoracao"),

    data_emissao: text("data_emissao"),
    data_vencimento: text("data_vencimento"),
    data_transacao: text("data_transacao"),

    dias_atraso: integer("dias_atraso"),
    meses_atraso: integer("meses_atraso"),
    aging_dias: integer("aging_dias"),
    faixa_atraso: text("faixa_atraso"),
    fator: real("fator"),
    pmr_cliente: real("pmr_cliente"),
    mes: text("mes"),

    transacao_contabil: text("transacao_contabil"),
    codigo_conta: text("codigo_conta"),
    registro_fiscal: text("registro_fiscal"),

    status_planilha: text("status_planilha"),
    status: text("status").default("PENDENTE"),

    responsavel: text("responsavel"),
    origem_arquivo_id: integer("origem_arquivo_id"),

    observacao: text("observacao"),
  },
  (t) => ({
    uxDocDest: uniqueIndex("ux_titulos_doc_dest").on(
      t.documento,
      t.destino_codigo
    ),
  })
)

/* =========================================
   Estado manual por título (status/obs do app)
========================================= */
export const tituloState = sqliteTable(
  "titulo_state",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    documento: text("documento").notNull(),
    destino_codigo: text("destino_codigo").notNull(),
    status: text("status").default("PENDENTE"),
    observacao: text("observacao"),
    updated_at: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => ({
    uxTituloState: uniqueIndex("ux_titulo_state").on(
      t.documento,
      t.destino_codigo
    ),
  })
)

/* =========================================
   Metadados gerais
========================================= */
export const appMeta = sqliteTable("app_meta", {
  key: text("key").primaryKey(),
  value: text("value"),
  updated_at: text("updated_at").default(sql`CURRENT_TIMESTAMP`),
})

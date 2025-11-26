<template>
  <div class="p-6 space-y-4" v-if="item">
    <!-- Cabeçalho -->
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold">Detalhe do Título #{{ item.id }}</h2>
      <button
        class="border rounded px-3 py-2 text-sm hover:bg-gray-50"
        @click="voltar"
      >
        Voltar
      </button>
    </div>

    <!-- Status + chave -->
    <div class="rounded border p-4 bg-white space-y-2">
      <div class="flex items-center gap-3">
        <span
          class="px-2 py-1 rounded text-xs font-semibold"
          :class="statusClass(item.status_final)"
        >
          {{
            Array.isArray(item.status_final)
              ? item.status_final[0]
              : item.status_final || "PENDENTE"
          }}
        </span>
        <div class="text-sm text-gray-600">
          <b>Documento:</b> {{ orDash(item.documento) }} • <b>Destino:</b>
          {{ orDash(item.destino_codigo) }}
          <span v-if="item.destino_nome">- {{ item.destino_nome }}</span>
        </div>
      </div>
      <div v-if="item.observacao_state" class="text-sm text-gray-700">
        <b>Observação (estado):</b> {{ item.observacao_state }}
        <span v-if="item.observacao_updated_at" class="text-xs text-gray-400">
          ({{ item.observacao_updated_at }})
        </span>
      </div>
    </div>

    <!-- Blocos -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <!-- Cliente -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Cliente</h3>
        <KV label="[IdCliente] Cliente ID" :value="item.cliente_id" />
        <KV label="[NombreCliente] Nome" :value="item.cliente_nome" />
        <KV
          label="[DocumentoCliente] Documento (Cliente)"
          :value="item.cliente_documento"
        />
        <KV label="[Responsável] Responsável" :value="item.responsavel" />
      </div>

      <!-- Documento / Destino -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Documento / Destino</h3>
        <KV label="[NotaFiscalLegal] Documento (NF)" :value="item.documento" />
        <KV label="[Comprobante] Comprovante" :value="item.comprovante" />
        <KV label="[Concepto] Descrição" :value="item.descricao" />
        <KV
          label="[CodigoDestino] Destino Código"
          :value="item.destino_codigo"
        />
        <KV label="[NombreDestino] Destino Nome" :value="item.destino_nome" />
        <KV
          label="[Situação] Situação (planilha)"
          :value="item.status_planilha"
        />
        <KV label="[—] Status (base)" :value="item.status" />
      </div>

      <!-- Valores principais -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Valores</h3>
        <KV label="[Moneda] Moeda" :value="item.moeda" />
        <KV
          label="[Tipo de Cambio Factura] TC Fatura"
          :value="fmt(item.cambio_fatura, 'num')"
        />
        <KV
          label="[ImportePendienteOriginal] Bruto (original)"
          :value="fmt(item.valor_bruto_original, 'money')"
        />
        <KV
          label="[ImportePendienteLocal] Bruto (local)"
          :value="fmt(item.valor_bruto_local, 'money')"
        />
        <KV
          label="[Valor Líquido] Líquido"
          :value="fmt(item.valor_liquido, 'money')"
        />
      </div>

      <!-- Retenções / Diferenças -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Retenções & Diferenças</h3>
        <KV
          label="[Retenção Contratual] Retenção Contratual"
          :value="fmt(item.retencao_contratual, 'money')"
        />
        <KV label="[CSLL] CSLL" :value="fmt(item.retencao_csll, 'money')" />
        <KV label="[IR] IR" :value="fmt(item.retencao_ir, 'money')" />
        <KV
          label="[DiferenciaCambio] Dif. Câmbio"
          :value="fmt(item.dif_cambio, 'money')"
        />
        <KV
          label="[ImportePendienteLocalFechaFactura] Valor local na emissão"
          :value="fmt(item.valor_local_na_emissao, 'money')"
        />
        <KV
          label="[DiferenciaValoracionLocal] Dif. Valoração (local)"
          :value="fmt(item.dif_valoracao_local, 'money')"
        />
        <KV label="[TCRevaluo] TC Reval" :value="fmt(item.tc_reval, 'num')" />
        <KV
          label="[TC Registro] TC Registro"
          :value="fmt(item.tc_registro, 'num')"
        />
        <KV
          label="[Importe Fra ML a fecha Registro] Valor ML na data do registro"
          :value="fmt(item.valor_ml_data_registro, 'money')"
        />
        <KV
          label="[Diferencia Valoracion] Dif. Valoração"
          :value="fmt(item.dif_valoracao, 'money')"
        />
        <KV
          label="[ValorActual] Valor Atual"
          :value="fmt(item.valor_atual, 'money')"
        />
      </div>

      <!-- Datas / Atraso -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Datas / Atraso</h3>
        <KV
          label="[FechaFactura] Emissão"
          :value="fmtDate(item.data_emissao)"
        />
        <KV
          label="[FechaVencimiento] Vencimento"
          :value="fmtDate(item.data_vencimento)"
        />
        <KV
          label="[FechaTransaccion] Transação"
          :value="fmtDate(item.data_transacao)"
        />
        <KV label="[AntiguedadDia] Dias atraso" :value="item.dias_atraso" />
        <KV label="[AntiguedadMes] Meses atraso" :value="item.meses_atraso" />
        <KV
          label="[Aging (em dias)] Aging (em dias)"
          :value="item.aging_dias"
        />
        <KV label="[Faixas] Faixas" :value="item.faixa_atraso" />
        <KV label="[Fator] Fator" :value="item.fator" />
        <KV label="[PMR x Cliente] PMR x Cliente" :value="item.pmr_cliente" />
        <KV label="[mês] Mês" :value="item.mes" />
      </div>

      <!-- Contábil / Metadados -->
      <div class="rounded border p-4 bg-white">
        <h3 class="font-semibold mb-2">Contábil / Metadados</h3>
        <KV
          label="[TransaccionContable] Transação contábil"
          :value="item.transacao_contabil"
        />
        <KV label="[CodigoCuenta] Código conta" :value="item.codigo_conta" />
        <KV
          label="[RegistroFiscal] Registro fiscal"
          :value="item.registro_fiscal"
        />
        <KV label="[ID] ID" :value="item.id" />
        <KV
          label="[Origem_Arquivo_ID] Origem Arquivo ID"
          :value="item.origem_arquivo_id"
        />
        <KV label="[JOIN] Status Final" :value="item.status_final" />
        <KV label="[Estado] Obs (estado)" :value="item.observacao_state" />
        <KV
          label="[Estado] Obs atualizado em"
          :value="item.observacao_updated_at"
        />
      </div>

      <!-- Observação da planilha -->
      <div class="rounded border p-4 bg-white md:col-span-2">
        <h3 class="font-semibold mb-2">Observação (título - planilha)</h3>
        <div class="text-sm text-gray-700 whitespace-pre-wrap">
          {{ orDash(item.observacao) }}
        </div>
      </div>
    </div>
  </div>

  <div v-else class="p-6 text-sm text-gray-600">Carregando...</div>
</template>

<script setup lang="ts">
import { onMounted, ref, defineComponent, h } from "vue"
import { useRoute, useRouter } from "vue-router"

const route = useRoute()
const router = useRouter()
const item = ref<any | null>(null)

/** KV com parsing de "[Original] Rótulo amigável"
 *  Mostra:
 *   - Linha 1: Rótulo amigável (cinza mais forte)
 *   - Linha 2: [Original] menor e cinza claro
 */
const KV = defineComponent({
  name: "KV",
  props: {
    label: { type: String, required: true },
    value: { required: false },
  },
  setup(props) {
    const raw = props.label ?? ""
    let original = ""
    let friendly = raw

    // Se o label começa com [Original] extrai e o restante vira amigável
    const m = raw.match(/^\s*\[([^\]]+)\]\s*(.*)$/)
    if (m) {
      original = m[1] || ""
      friendly = m[2] || ""
    }

    return () =>
      h("div", { class: "text-sm text-gray-700 flex py-1" }, [
        // Coluna do rótulo (duas linhas)
        h("div", { class: "w-56 pr-3" }, [
          h(
            "div",
            { class: "text-gray-700 font-medium leading-tight" },
            friendly || (original ? original : raw)
          ),
          original
            ? h(
                "div",
                { class: "text-xs text-gray-400 leading-tight" },
                `[${original}]`
              )
            : null,
        ]),
        // Valor
        h(
          "div",
          { class: "flex-1 font-medium break-words" },
          props.value !== null &&
            props.value !== undefined &&
            props.value !== ""
            ? String(props.value)
            : "—"
        ),
      ])
  },
})

function voltar() {
  if (history.length > 1) router.back()
  else router.push("/titulos")
}

function orDash(v: any) {
  return v !== null && v !== undefined && v !== "" ? v : "—"
}

function statusClass(s?: any) {
  // força string, mesmo que venha número, null ou objeto
  const k = s == null || s === "" ? "PENDENTE" : String(s).toUpperCase()

  switch (k) {
    case "PAGO":
      return "bg-green-100 text-green-700 border border-green-200"

    case "COBRANÇA":
      return "bg-amber-100 text-amber-800 border border-amber-200"

    case "JURÍDICO":
    case "JURIDICO":
      return "bg-purple-100 text-purple-700 border border-purple-200"

    case "CANCELADA":
    case "CANCELADO":
      return "bg-gray-300 text-gray-800 border border-gray-400"

    case "ATRASADO":
      return "bg-red-100 text-red-700 border border-red-200"

    // casos antigos / legados (se ainda existirem no banco)
    case "BAIXA":
      return "bg-blue-100 text-blue-700 border border-blue-200"
    case "PARCIAL":
      return "bg-amber-100 text-amber-800 border border-amber-200"
    case "RENEGOCIADO":
      return "bg-purple-100 text-purple-700 border border-purple-200"

    default:
      return "bg-gray-100 text-gray-700 border border-gray-200"
  }
}

function fmt(n: any, mode: "money" | "num" = "num") {
  const v = Number(n ?? 0)
  if (!Number.isFinite(v)) return ""
  if (mode === "money")
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
  return v.toLocaleString("pt-BR")
}

function fmtDate(s?: string | null) {
  if (!s) return ""
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return s as string
  const [, y, mo, d] = m
  return `${d}/${mo}/${y}`
}

onMounted(async () => {
  try {
    const id = String(route.params.id) // agora SEMPRE string

    // @ts-ignore
    const data = await window.api.titleGet({ id })

    if (!data) {
      console.warn("[TituloDetalhe] título não encontrado para id", id)
    }

    item.value = data
  } catch (e: any) {
    console.error("[TituloDetalhe] erro ao carregar título:", e)
  }
})
</script>

<style scoped></style>

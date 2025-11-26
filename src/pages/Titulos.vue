<template>
  <div class="p-6 space-y-4">
    <div class="flex items-end gap-3">
      <div>
        <!-- Coloque acima dos filtros -->
        <div
          v-if="lastMsg"
          class="rounded border mb-5 border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"
        >
          <b>Atualização de vencidos:</b> {{ lastMsg }}
        </div>
        <label class="block text-xs text-gray-500 mb-1"
          >Buscar (cliente/documento)</label
        >
        <input
          v-model="q"
          @keydown.enter="carregar(1)"
          class="border rounded px-3 py-2 text-sm w-80"
          placeholder="ex.: joão, NF-123"
        />
      </div>
      <div>
        <label class="block text-xs text-gray-500 mb-1">Página</label>
        <input
          type="number"
          v-model.number="page"
          min="1"
          class="border rounded px-3 py-2 text-sm w-24"
        />
      </div>
      <div>
        <label class="block text-xs text-gray-500 mb-1">Itens por página</label>
        <select
          v-model.number="pageSize"
          class="border rounded px-3 py-2 text-sm"
        >
          <option :value="20">20</option>
          <option :value="50">50</option>
          <option :value="100">100</option>
        </select>
      </div>
      <button class="border rounded px-3 py-2 text-sm" @click="carregar(1)">
        Filtrar
      </button>
    </div>

    <div class="flex items-center gap-6 text-sm text-gray-700">
      <div><b>Total registros:</b> {{ totals.total_registros }}</div>
      <div><b>Bruto (local):</b> {{ fmt(totals.total_bruto_local) }}</div>
      <div><b>Líquido:</b> {{ fmt(totals.total_liquido) }}</div>
    </div>

    <div class="overflow-auto border rounded">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-100">
          <tr>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('status')"
            >
              Status
              <span class="ml-1 text-[10px]">{{ sortArrow("status") }}</span>
            </th>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('cliente_nome')"
            >
              Cliente
              <span class="ml-1 text-[10px]">{{
                sortArrow("cliente_nome")
              }}</span>
            </th>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('documento')"
            >
              Documento
              <span class="ml-1 text-[10px]">{{ sortArrow("documento") }}</span>
            </th>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('destino_codigo')"
            >
              Destino
              <span class="ml-1 text-[10px]">{{
                sortArrow("destino_codigo")
              }}</span>
            </th>
            <th
              class="text-right p-2 border-b cursor-pointer select-none"
              @click="toggleSort('valor_bruto_local')"
            >
              Bruto
              <span class="ml-1 text-[10px]">{{
                sortArrow("valor_bruto_local")
              }}</span>
            </th>
            <th
              class="text-right p-2 border-b cursor-pointer select-none"
              @click="toggleSort('valor_liquido')"
            >
              Líquido
              <span class="ml-1 text-[10px]">{{
                sortArrow("valor_liquido")
              }}</span>
            </th>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('data_vencimento')"
            >
              Vencimento
              <span class="ml-1 text-[10px]">{{
                sortArrow("data_vencimento")
              }}</span>
            </th>
            <th
              class="text-left p-2 border-b cursor-pointer select-none"
              @click="toggleSort('paid_at')"
            >
              Data Pagto
              <span class="ml-1 text-[10px]">{{ sortArrow("paid_at") }}</span>
            </th>
            <th class="text-left p-2 border-b">Obs.</th>
            <th class="text-left p-2 border-b">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="r in rows"
            :key="r.id"
            class="odd:bg-white even:bg-gray-50 hover:bg-amber-50 cursor-pointer active:bg-amber-100 hover:shadow-sm transition-all"
            @click="visualizar(r)"
          >
            <td class="p-2 border-b">
              <span
                class="px-2 py-1 rounded text-xs font-semibold"
                :class="statusClass(r.status_final)"
              >
                {{ statusLabel(r.status_final) }}
              </span>
            </td>
            <td class="p-2 border-b">{{ r.cliente_nome }}</td>
            <td class="p-2 border-b">{{ r.documento }}</td>
            <td class="p-2 border-b">{{ r.destino_codigo }}</td>
            <td class="p-2 border-b text-right">
              {{ fmt(r.valor_bruto_local) }}
            </td>
            <td class="p-2 border-b text-right">{{ fmt(r.valor_liquido) }}</td>
            <td class="p-2 border-b">{{ fmtDate(r.data_vencimento) }}</td>
            <td class="p-2 border-b">
              {{ fmtDate(r.paid_at) }}
            </td>
            <td class="p-2 border-b">
              <span class="text-xs text-gray-700 line-clamp-2">{{
                r.observacao[0]
              }}</span>
            </td>
            <td class="p-2 border-b">
              <!-- Editar vem no próximo passo (abrir página de detalhe) -->
              <button
                class="text-blue-600 hover:underline text-sm"
                @click.stop="abrirEdicao(r)"
              >
                Editar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center gap-2">
      <button
        class="border rounded px-2 py-1 text-sm"
        @click="prev"
        :disabled="page <= 1"
      >
        « Anterior
      </button>
      <span class="text-sm text-gray-600">Página {{ page }}</span>
      <button
        class="border rounded px-2 py-1 text-sm"
        @click="next"
        :disabled="rows.length < pageSize"
      >
        Próxima »
      </button>
      <span class="text-xs text-gray-500 ml-2">{{ rows.length }} itens</span>
    </div>

    <p class="text-xs text-gray-500">{{ msg }}</p>
  </div>
  <EditarTituloModal
    v-if="showModal && tituloSelecionado"
    :titulo="tituloSelecionado"
    @close="fecharModal"
    @saved="onSalvou"
  />
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import EditarTituloModal from "./EditarTituloModal.vue"
const router = useRouter()

const q = ref("")
const page = ref(1)
const pageSize = ref(50)
const rows = ref<any[]>([])
const totals = ref<{
  total_registros: number
  total_bruto_local: number
  total_liquido: number
}>({
  total_registros: 0,
  total_bruto_local: 0,
  total_liquido: 0,
})
const msg = ref("")

const lastMsg = ref("")

const showModal = ref(false)
const tituloSelecionado = ref(null)

// Ordenação
const sortBy = ref<
  | "id"
  | "status"
  | "cliente_nome"
  | "documento"
  | "destino_codigo"
  | "valor_bruto_local"
  | "valor_liquido"
  | "data_vencimento"
  | "paid_at"
>("id")
const sortDir = ref<"asc" | "desc">("desc")

// Alternar ordenação ao clicar no cabeçalho
function toggleSort(col: typeof sortBy.value) {
  if (sortBy.value === col) {
    sortDir.value = sortDir.value === "asc" ? "desc" : "asc"
  } else {
    sortBy.value = col
    sortDir.value = "asc"
  }
  carregar(1) // ao mudar ordenação, volta pra página 1
}

// Retorna a seta de ordenação para a coluna
function sortArrow(col: typeof sortBy.value) {
  if (sortBy.value !== col) return ""
  return sortDir.value === "asc" ? "▲" : "▼"
}

// Abrir modal de edição
function abrirEdicao(row: null) {
  tituloSelecionado.value = row
  showModal.value = true
}
// Fechar modal de edição
function fecharModal() {
  showModal.value = false
}
// Ação após salvar edição
async function onSalvou() {
  await carregar(page.value)
  await loadLastMsg()
  fecharModal()
}
// Carregar a última mensagem de atualização
async function loadLastMsg() {
  try {
    // @ts-ignore
    const meta = await window.api.metaGet("last_overdue_run")
    if (meta?.value) {
      const parsed = JSON.parse(meta.value)
      // exemplo de mensagem: "03/11/2025 12:34 • 87 registros atualizados • corte 2025-11-03"
      const when = new Date(parsed.at)
      const hora = when.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      })
      lastMsg.value = `${hora} • ${parsed.updated} registros atualizados • corte ${parsed.date_cut}`
    } else {
      lastMsg.value = "Ainda não processado."
    }
  } catch {
    lastMsg.value = ""
  }
}
// Formatar número como moeda BRL
function fmt(n: any) {
  const v = Number(n ?? 0)
  if (!Number.isFinite(v)) return ""
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}
// Retorna classes CSS para o status
function statusClass(s: any) {
  const k = String(s ?? "PENDENTE").toUpperCase()

  switch (k) {
    case "JURÍDICO":
    case "JURIDICO": // aceitar sem acento
      return "bg-purple-100 text-purple-700 border border-purple-200"

    case "CANCELADA":
      return "bg-gray-300 text-gray-800 border border-gray-400"

    case "ATRASADO":
      return "bg-red-100 text-red-700 border border-red-200"

    case "PAGO":
      return "bg-green-100 text-green-700 border border-green-200"

    case "COBRANÇA":
    case "COBRANCA": // aceitar sem acento
      return "bg-amber-100 text-amber-800 border border-amber-200"

    default:
      // PENDENTE ou desconhecido
      return "bg-gray-100 text-gray-700 border border-gray-200"
  }
}

function statusLabel(s: any) {
  const raw = String(s ?? "")
    .trim()
    .toUpperCase()

  if (!raw) return "PENDENTE"

  // Mantém só os status oficiais
  if (raw === "JURÍDICO" || raw === "JURIDICO") return "JURÍDICO"
  if (raw === "CANCELADA") return "CANCELADA"
  if (raw === "ATRASADO") return "ATRASADO"
  if (raw === "PAGO") return "PAGO"
  if (raw === "COBRANÇA" || raw === "COBRANCA") return "COBRANÇA"

  // Qualquer coisa fora disso cai em PENDENTE
  return "PENDENTE"
}
// Navegar para página de detalhe
function visualizar(r: any) {
  router.push(`/titulos/${r.id}`)
}

//Formatar data para o padrão dd/mm/yyyy
function fmtDate(s: any) {
  if (!s) return ""

  // Se vier Date do Mongo
  if (s instanceof Date) {
    const y = s.getFullYear()
    const mo = String(s.getMonth() + 1).padStart(2, "0")
    const d = String(s.getDate()).padStart(2, "0")
    return `${d}/${mo}/${y}`
  }

  // Se vier como tipo qualquer, força para string
  const str = String(s).trim()
  if (!str) return ""

  // ISO yyyy-mm-dd
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (m) {
    const [, y, mo, d] = m
    return `${d}/${mo}/${y}`
  }

  // Outro formato qualquer → devolve como veio
  return str
}

// Função para carregar os dados
async function carregar(p?: number) {
  if (p) page.value = p
  msg.value = "Carregando..."
  try {
    // @ts-ignore
    const res = await window.api.titlesList({
      q: q.value,
      page: page.value,
      pageSize: pageSize.value,
      sortBy: sortBy.value,
      sortDir: sortDir.value,
    })
    rows.value = res?.rows ?? []
    totals.value = res?.totals ?? totals.value
    msg.value = `OK (${rows.value.length} itens)`
  } catch (e: any) {
    console.error(e)
    msg.value = "Erro: " + (e?.message || e)
  }
}
// Funções de navegação de página
function next() {
  if (rows.value.length >= pageSize.value) carregar(page.value + 1)
}
// Funções de navegação de página
function prev() {
  if (page.value > 1) carregar(page.value - 1)
}
// Carregar dados ao montar o componente
onMounted(() => {
  loadLastMsg(), carregar(1)
})
</script>

<template>
  <!-- Overlay -->
  <Transition
    enter-active-class="transition-opacity duration-150"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
      role="presentation"
      @click="$emit('close')"
      @keydown.esc="$emit('close')"
    ></div>
  </Transition>

  <!-- Dialog -->
  <Transition
    enter-active-class="transition transform duration-200"
    enter-from-class="opacity-0 scale-95 translate-y-2"
    enter-to-class="opacity-100 scale-100 translate-y-0"
    leave-active-class="transition transform duration-150"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editar-titulo-heading"
      @keydown.stop
    >
      <div
        class="w-full max-w-md rounded-2xl bg-white/80 shadow-xl ring-1 ring-black/5 backdrop-blur-md"
        @click.stop
      >
        <div class="p-6">
          <h3
            id="editar-titulo-heading"
            class="text-lg font-semibold tracking-tight"
          >
            Editar Título
          </h3>

          <!-- Identificação -->
          <div class="mt-3 text-sm text-gray-700 space-y-1">
            <div><b>Cliente:</b> {{ titulo.cliente_nome || "—" }}</div>
            <div><b>Documento:</b> {{ titulo.documento || "—" }}</div>
            <div>
              <b>Destino:</b>
              {{ titulo.destino_codigo || "—" }}
              <span v-if="titulo.destino_nome">
                - {{ titulo.destino_nome }}</span
              >
            </div>
          </div>

          <!-- Form -->
          <div class="mt-5 space-y-3">
            <label class="block text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              v-model="status"
              class="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
              autofocus
            >
              <!-- somente os status definidos -->
              <option value="ATRASADO">Atrasado</option>
              <option value="PAGO">Pago</option>
              <option value="COBRANÇA">Cobrança</option>
              <option value="JURÍDICO">Jurídico</option>
              <option value="CANCELADA">Cancelada</option>
            </select>

            <!-- Data de pagamento (só aparece se status = PAGO) -->
            <div v-if="status === 'PAGO'">
              <label class="block text-sm font-medium text-gray-700">
                Data do Pagamento
              </label>
              <input
                v-model="paidAt"
                type="date"
                class="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            <label class="block text-sm font-medium text-gray-700">
              Observação
            </label>
            <textarea
              v-model="observacao"
              rows="3"
              class="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/40"
              placeholder="Escreva uma observação…"
            ></textarea>
          </div>

          <!-- Actions -->
          <div class="mt-6 flex justify-end gap-2">
            <button
              class="px-3 py-2 text-sm rounded-xl border border-gray-300 hover:bg-gray-50"
              @click="$emit('close')"
            >
              Cancelar
            </button>
            <button
              class="px-3 py-2 text-sm rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:scale-[.99] transition"
              @click="salvar"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from "vue"

const props = defineProps({
  titulo: { type: Object, required: true },
})
const emit = defineEmits(["close", "saved"])

const status = ref("COBRANÇA")
const observacao = ref("")
const paidAt = ref("")

function todayISO() {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${d.getFullYear()}-${mm}-${dd}`
}

// normaliza status vindo do backend
function normalizarStatus(raw) {
  if (!raw) return null
  const k = String(raw).toUpperCase()

  if (k === "ATRASADO") return "ATRASADO"
  if (k === "PAGO") return "PAGO"
  if (k === "COBRANÇA" || k === "COBRANCA") return "COBRANÇA"
  if (k === "JURÍDICO" || k === "JURIDICO") return "JURÍDICO"
  if (k === "CANCELADA") return "CANCELADA"

  return null
}

// normaliza qualquer valor (Date/string) para 'YYYY-MM-DD'
function normalizeDateInput(v) {
  if (!v) return ""
  if (v instanceof Date) {
    const mm = String(v.getMonth() + 1).padStart(2, "0")
    const dd = String(v.getDate()).padStart(2, "0")
    return `${v.getFullYear()}-${mm}-${dd}`
  }
  const s = String(v).slice(0, 10) // assume ISO ou parecido
  return s
}

watch(
  () => props.titulo,
  (t) => {
    const norm = normalizarStatus(t?.status_final)
    status.value = norm || "COBRANÇA"

    observacao.value = t?.observacao_state ?? t?.observacao ?? ""
    paidAt.value = normalizeDateInput(t?.paid_at)
  },
  { immediate: true }
)

// Quando muda para PAGO, sugerir hoje; se mudar pra outro, limpa data
watch(
  () => status.value,
  (nv) => {
    if (nv === "PAGO" && !paidAt.value) {
      paidAt.value = todayISO()
    }
    if (nv !== "PAGO") {
      paidAt.value = ""
    }
  }
)

async function salvar() {
  const payload = {
    documento: String(props.titulo.documento ?? ""),
    destino_codigo: String(props.titulo.destino_codigo ?? ""),
    status: String(status.value ?? ""),
    observacao: String(observacao.value ?? ""),
    paid_at:
      status.value === "PAGO" && paidAt.value ? String(paidAt.value) : null,
  }

  // Força um objeto 100% serializável pro IPC
  const safePayload = JSON.parse(JSON.stringify(payload))

  // @ts-ignore
  await window.api.titleSetState(safePayload)
  emit("saved")
}
</script>

<style scoped></style>

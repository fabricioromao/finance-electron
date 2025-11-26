<template>
  <div class="p-6 space-y-4">
    <h2 class="text-xl font-bold">Configurações · Taxas por Cliente</h2>

    <div class="flex gap-2 items-end">
      <div>
        <label class="block text-xs text-gray-500 mb-1">Buscar cliente</label>
        <input
          v-model="q"
          @keydown.enter="carregar(1)"
          class="border rounded px-3 py-2 text-sm w-80"
          placeholder="nome ou documento"
        />
      </div>
      <button class="border rounded px-3 py-2 text-sm" @click="carregar(1)">
        Filtrar
      </button>

      <div class="ml-auto flex items-center gap-2">
        <input
          v-model="novoBusca"
          class="border rounded px-2 py-1 text-sm"
          placeholder="buscar na base de títulos"
        />
        <button
          class="border rounded px-2 py-1 text-sm"
          @click="buscarClientesBase"
        >
          Sugerir clientes
        </button>
      </div>
    </div>

    <div v-if="sugestoes.length" class="border rounded p-2 text-xs bg-gray-50">
      <div class="font-semibold mb-1">Sugestões (base de títulos)</div>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="c in sugestoes"
          :key="c.cliente_documento"
          class="px-2 py-1 border rounded hover:bg-gray-100"
          @click="preencherDoSugestao(c)"
        >
          {{ c.cliente_nome }} — {{ c.cliente_documento }}
        </button>
      </div>
    </div>

    <div class="overflow-auto border rounded">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-100">
          <tr>
            <th class="text-left p-2 border-b">Cliente</th>
            <th class="text-left p-2 border-b">Documento</th>
            <th class="text-right p-2 border-b">CSLL (%)</th>
            <th class="text-right p-2 border-b">IR (%)</th>
            <th class="text-left p-2 border-b">Atualizado</th>
            <th class="text-left p-2 border-b">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(r, i) in rows"
            :key="i"
            class="odd:bg-white even:bg-gray-50"
          >
            <td class="p-2 border-b">
              <input
                v-model="r.cliente_nome"
                class="border rounded px-2 py-1 w-72"
              />
            </td>
            <td class="p-2 border-b">
              <input
                v-model="r.cliente_documento"
                class="border rounded px-2 py-1 w-56"
              />
            </td>
            <td class="p-2 border-b text-right">
              <input
                v-model.number="r.csll_pct"
                type="number"
                step="0.01"
                class="border rounded px-2 py-1 w-28 text-right"
              />
            </td>
            <td class="p-2 border-b text-right">
              <input
                v-model.number="r.ir_pct"
                type="number"
                step="0.01"
                class="border rounded px-2 py-1 w-28 text-right"
              />
            </td>
            <td class="p-2 border-b text-xs text-gray-600">
              {{ r.updated_at || "" }}
            </td>
            <td class="p-2 border-b">
              <button class="text-blue-600 hover:underline" @click="salvar(r)">
                Salvar
              </button>
            </td>
          </tr>

          <!-- Linha para novo cadastro rápido -->
          <tr class="bg-amber-50">
            <td class="p-2 border-b">
              <input
                v-model="novo.cliente_nome"
                class="border rounded px-2 py-1 w-72"
                placeholder="Novo cliente — Nome"
              />
            </td>
            <td class="p-2 border-b">
              <input
                v-model="novo.cliente_documento"
                class="border rounded px-2 py-1 w-56"
                placeholder="CPF/CNPJ"
              />
            </td>
            <td class="p-2 border-b text-right">
              <input
                v-model.number="novo.csll_pct"
                type="number"
                step="0.01"
                class="border rounded px-2 py-1 w-28 text-right"
                placeholder="ex: 3"
              />
            </td>
            <td class="p-2 border-b text-right">
              <input
                v-model.number="novo.ir_pct"
                type="number"
                step="0.01"
                class="border rounded px-2 py-1 w-28 text-right"
                placeholder="ex: 1.5"
              />
            </td>
            <td class="p-2 border-b text-xs text-gray-600"></td>
            <td class="p-2 border-b">
              <button
                class="text-green-700 hover:underline"
                @click="salvar(novo, true)"
              >
                Adicionar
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
      <span class="text-xs text-gray-500 ml-2">{{ total }} itens</span>
    </div>

    <p class="text-xs text-gray-500">{{ msg }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"

const q = ref("")
const page = ref(1)
const pageSize = ref(50)
const total = ref(0)
const rows = ref<any[]>([])
const msg = ref("")

const novo = ref<any>({
  cliente_nome: "",
  cliente_documento: "",
  csll_pct: null,
  ir_pct: null,
})
const novoBusca = ref("")
const sugestoes = ref<any[]>([])

async function carregar(p?: number) {
  if (p) page.value = p
  msg.value = "Carregando..."
  // @ts-ignore
  const res = await window.api.clientTaxList({
    q: q.value,
    page: page.value,
    pageSize: pageSize.value,
  })
  rows.value = res?.rows ?? []
  total.value = res?.total ?? 0
  msg.value = `OK (${rows.value.length} itens)`
}

async function salvar(r: any, isNovo = false) {
  if (!r?.cliente_documento) {
    alert("Informe o documento (CPF/CNPJ)")
    return
  }
  // normaliza números
  const payload = {
    cliente_id: r.cliente_id ?? null,
    cliente_documento: String(r.cliente_documento),
    cliente_nome: r.cliente_nome ?? null,
    csll_pct: r.csll_pct != null ? Number(r.csll_pct) : null,
    ir_pct: r.ir_pct != null ? Number(r.ir_pct) : null,
  }
  // @ts-ignore
  await window.api.clientTaxUpsert(payload)
  if (isNovo)
    novo.value = {
      cliente_nome: "",
      cliente_documento: "",
      csll_pct: null,
      ir_pct: null,
    }
  await carregar(page.value)
}

function next() {
  if (rows.value.length >= pageSize.value) carregar(page.value + 1)
}
function prev() {
  if (page.value > 1) carregar(page.value - 1)
}

// sugestões vindas da base de títulos
async function buscarClientesBase() {
  // @ts-ignore
  sugestoes.value = await window.api.clientTaxClientesDistinct({
    q: novoBusca.value,
    limit: 100,
  })
}
function preencherDoSugestao(c: any) {
  novo.value.cliente_nome = c.cliente_nome
  novo.value.cliente_documento = c.cliente_documento
}

onMounted(() => carregar(1))
</script>

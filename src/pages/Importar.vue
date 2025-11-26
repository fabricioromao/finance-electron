<template>
  <div class="p-6 space-y-4">
    <h2 class="text-xl font-bold">Importar Planilha (primeira aba)</h2>

    <input type="file" accept=".xlsx,.xls" @change="onFile" class="block" />

    <div v-if="columns.length" class="border rounded p-3">
      <h3 class="font-semibold mb-2">Preview (primeiras 20 linhas)</h3>
      <div class="overflow-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr>
              <th v-for="c in columns" :key="c" class="text-left border-b p-1">
                {{ c }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in preview" :key="i">
              <td v-for="c in columns" :key="c" class="border-b p-1">
                {{ row[c] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <button
      v-if="rows.length"
      class="border rounded px-3 py-2"
      @click="importar"
    >
      Importar
    </button>

    <p class="text-sm text-gray-600">{{ msg }}</p>
  </div>
</template>

<script setup lang="ts">
import * as XLSX from "xlsx"
import { ref } from "vue"

const msg = ref("")
const rows = ref<Record<string, any>[]>([])
const columns = ref<string[]>([])
const preview = ref<Record<string, any>[]>([])
const filename = ref("")

// Carrega o arquivo Excel e extrai os dados da PRIMEIRA aba
async function onFile(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  filename.value = file.name
  msg.value = "Lendo arquivo…"

  const data = await file.arrayBuffer()
  // raw:true mantém números como número; cellDates:true tenta retornar Date
  const wb = XLSX.read(data, { type: "array", raw: true, cellDates: true })

  const firstSheetName = wb.SheetNames[0]
  if (!firstSheetName) {
    msg.value = "Nenhuma aba encontrada na planilha."
    rows.value = []
    columns.value = []
    preview.value = []
    return
  }

  const ws = wb.Sheets[firstSheetName]
  // defval:null evita 'undefined' — padroniza ausentes como null
  const matrix = XLSX.utils.sheet_to_json(ws, {
    header: 1,
    defval: null,
  }) as any[][]

  if (!matrix.length) {
    msg.value = "A aba está vazia."
    rows.value = []
    columns.value = []
    preview.value = []
    return
  }

  // Encontra a primeira linha não-vazia para ser o cabeçalho
  let headerRowIdx = -1
  for (let i = 0; i < matrix.length; i++) {
    const row = matrix[i] || []
    const hasSomething = row.some((v) => v !== null && String(v).trim() !== "")
    if (hasSomething) {
      headerRowIdx = i
      break
    }
  }
  if (headerRowIdx === -1) {
    msg.value = "Não foi possível identificar o cabeçalho."
    rows.value = []
    columns.value = []
    preview.value = []
    return
  }

  // Cria o cabeçalho (nomes de coluna)
  const rawHeader = (matrix[headerRowIdx] || []) as any[]
  const header = rawHeader.map((h) => (h == null ? "" : String(h).trim()))
  // Corpo começa na linha seguinte ao cabeçalho
  const body = matrix.slice(headerRowIdx + 1)

  const arr = body
    .map((r: any[]) => {
      const o: Record<string, any> = {}
      header.forEach((h, i) => {
        if (!h) return
        const val = i < r.length ? r[i] : null
        o[h] = val
      })
      return o
    })
    // mantém apenas linhas com ao menos um valor relevante
    .filter((r) =>
      Object.values(r).some((v) => v !== null && String(v).trim() !== "")
    )

  rows.value = arr
  columns.value = header.filter((h) => h) // remove colunas vazias
  preview.value = arr.slice(0, 20)
  msg.value = `Carregado: ${arr.length} linhas (aba: ${firstSheetName}).`
}

// Importa os dados para o banco
async function importar() {
  if (!rows.value.length) return
  msg.value = "Importando..."

  try {
    // Dados 100% serializáveis (sem undefined/NaN/objetos não clonáveis)
    const safeRows = rows.value.map((r) => {
      const out: Record<string, any> = {}
      for (const [k, v] of Object.entries(r)) {
        let val: any = v
        if (val instanceof Date) {
          // normaliza Date para YYYY-MM-DD (UTC)
          val = new Date(
            Date.UTC(val.getFullYear(), val.getMonth(), val.getDate())
          )
            .toISOString()
            .slice(0, 10)
        }
        if (typeof val === "number" && !Number.isFinite(val)) val = null
        if (val === undefined) val = null
        if (
          val &&
          typeof val === "object" &&
          !(val instanceof String) &&
          !(val instanceof Number) &&
          !(val instanceof Date)
        ) {
          try {
            val = JSON.parse(JSON.stringify(val))
          } catch {
            val = String(val)
          }
        }
        out[String(k)] = val
      }
      return out
    })

    // @ts-ignore - exposto no preload
    const res: any = await window.api.importSaveRows({
      filename: filename.value,
      rows: safeRows,
    })

    msg.value = `OK: ${res.imported} linhas importadas (origem #${res.origemId}).`
  } catch (e: any) {
    console.error(e)
    msg.value = "Erro ao importar: " + (e?.message || e)
  }
}
</script>

<style scoped></style>

<template>
  <div class="p-6 space-y-3">
    <h2 class="text-xl font-bold">Configurações</h2>

    <div class="border rounded p-4 space-y-2">
      <h3 class="font-semibold">Processar vencidos</h3>
      <p class="text-sm text-gray-600">
        Define <b>ATRASADO</b> (vermelho) para todos os títulos com status
        <b>PENDENTE</b> e vencimento anterior à data atual.
      </p>
      <button
        class="border rounded px-3 py-2 text-sm hover:bg-gray-50"
        @click="processar"
      >
        Processar base (PENDENTES → ATRASADO se vencido)
      </button>
      <p class="text-sm text-gray-600">{{ msg }}</p>
    </div>

    <div class="mt-4 border rounded p-4 space-y-3">
      <h3 class="font-semibold text-red-700">Reset da base</h3>

      <!-- Reset suave -->
      <div class="flex items-center gap-3">
        <button
          class="border rounded px-3 py-2 text-sm hover:bg-gray-50"
          @click="softReset"
        >
          Reset suave (apaga títulos e ingest)
        </button>
        <label class="text-sm">
          <input type="checkbox" v-model="keepState" />
          Preservar status/observações (titulo_state)
        </label>
      </div>

      <!-- Reset total com senha -->
      <div class="space-y-2">
        <p class="text-xs text-gray-600">
          <b>Reset total</b> apaga TODO o banco. Digite a senha de reset para
          continuar.
        </p>
        <div class="flex items-center gap-2">
          <input
            v-model="resetPasswordInput"
            type="password"
            placeholder="Senha de reset"
            class="border rounded px-3 py-2 text-sm"
          />
          <button
            class="border rounded px-3 py-2 text-sm bg-red-600 text-white hover:bg-red-700"
            @click="hardReset"
          >
            Reset total (apaga banco)
          </button>
        </div>
        <p v-if="resetError" class="text-xs text-red-600">
          {{ resetError }}
        </p>
      </div>
    </div>

    <!-- Mensagem geral -->
    <p class="text-sm text-gray-600 mt-2">{{ msg }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
const keepState = ref(true)
const msg = ref("")
const resetPasswordInput = ref("")
const resetError = ref("")

// apaga títulos e ingest, mas preserva arquivo do banco
async function softReset() {
  msg.value = "Reset suave..."
  // @ts-ignore
  const res = await window.api.dbReset({
    mode: "soft",
    keepState: keepState.value,
  })
  msg.value = `OK: ${JSON.stringify(res)}`
}
async function hardReset() {
  resetError.value = ""

  if (!resetPasswordInput.value) {
    resetError.value = "Informe a senha de reset."
    return
  }

  if (!confirm("Tem certeza? Isso irá APAGAR TODO o banco.")) {
    return
  }

  msg.value = "Reset total..."

  // @ts-ignore
  const res = await window.api.dbReset({
    mode: "hard",
    password: resetPasswordInput.value,
  })

  if (!res?.ok) {
    resetError.value =
      res?.error === "INVALID_PASSWORD"
        ? "Senha incorreta."
        : "Erro ao resetar banco."
    msg.value = ""
    return
  }

  msg.value = `OK: ${JSON.stringify(res)}`
  resetPasswordInput.value = ""
}

// marca títulos PENDENTES como ATRASADO se vencidos
async function processar() {
  msg.value = "Processando..."
  try {
    // @ts-ignore
    const res = await window.api.titlesMarkOverdue()
    msg.value = `OK: ${res.updated} registros marcados como ATRASADO (corte ${res.date}).`
  } catch (e: any) {
    console.error(e)
    msg.value = "Erro: " + (e?.message || e)
  }
}
</script>

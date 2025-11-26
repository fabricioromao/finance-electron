<template>
  <div class="h-screen w-screen grid grid-cols-[16rem_1fr]">
    <Sidebar />
    <main class="h-full overflow-auto bg-gray-50">
      <header
        class="h-12 border-b bg-white/70 backdrop-blur-sm flex items-center justify-between px-4"
      >
        <div class="text-sm text-gray-500">
          Financeiro • Controle de Cobranças
        </div>
        <!-- <div class="flex items-center gap-2">
          <button class="text-xs border rounded px-2 py-1" @click="ping">
            Testar Ping
          </button>
          <span class="text-xs text-gray-500">Resp: {{ resp }}</span>
        </div> -->
      </header>
      <section><RouterView /></section>
    </main>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import Sidebar from "./Sidebar.vue"
const resp = ref("—")
async function ping() {
  if (!("api" in window) || typeof window.api?.ping !== "function") {
    resp.value = "preload?"
    return
  }
  resp.value = await window.api.ping()
}
</script>
<style scoped>
section {
  min-height: calc(100vh - 3rem);
}
</style>

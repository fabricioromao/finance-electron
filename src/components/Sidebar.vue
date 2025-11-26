<template>
  <aside
    class="h-full w-64 border-r bg-white/80 backdrop-blur-sm flex flex-col"
  >
    <div class="px-4 py-4 border-b">
      <h1 class="text-lg font-semibold">Controle de Cobranças</h1>
      <p class="text-xs text-gray-500">Sistema por: Renata Marinho</p>
    </div>

    <nav class="p-2 flex-1">
      <!-- Principais -->
      <RouterLink
        v-for="i in mainItems"
        :key="i.to"
        :to="i.to"
        class="block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100"
        :class="
          route.path.startsWith(i.to)
            ? 'bg-gray-100 text-gray-900'
            : 'text-gray-700'
        "
      >
        {{ i.label }}
      </RouterLink>

      <!-- Configurações (pai) -->
      <div class="mt-2">
        <button
          @click="showConfig = !showConfig"
          class="w-full text-left px-3 py-2 rounded-md text-sm font-medium flex justify-between hover:bg-gray-100"
          :class="
            route.path.startsWith('/config')
              ? 'bg-gray-100 text-gray-900'
              : 'text-gray-700'
          "
        >
          Configurações
          <span>{{ showConfig ? "▾" : "▸" }}</span>
        </button>

        <!-- Submenu de Configurações -->
        <div v-if="showConfig" class="ml-4 mt-1 space-y-1">
          <RouterLink
            v-for="c in configItems"
            :key="c.to"
            :to="c.to"
            class="block px-3 py-2 rounded-md text-xs font-medium hover:bg-gray-100"
            :class="
              route.path.startsWith(c.to)
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600'
            "
          >
            {{ c.label }}
          </RouterLink>
        </div>
      </div>
    </nav>

    <div class="p-3 text-xs text-gray-500 border-t">v0.1.0 • dev</div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRoute } from "vue-router"
const route = useRoute()

const mainItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/titulos", label: "Títulos" },
]

// Submenu de Config: inclua aqui suas páginas existentes (reset, meta, etc.)
const configItems = [
  { to: "/config/", label: "Reset / Manutenção" }, // ex.: truncate/hard reset
  { to: "/importar", label: "Importar" },
  { to: "/config/taxas-clientes", label: "Taxas por Cliente (CSLL/IR)" }, // NOVA
]

// Abre automaticamente se já está em /config
const showConfig = ref(route.path.startsWith("/config"))
</script>

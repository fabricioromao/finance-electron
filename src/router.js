import { createRouter, createWebHashHistory } from "vue-router";
const routes = [
    { path: "/", redirect: "/dashboard" },
    { path: "/dashboard", component: () => import("./pages/Dashboard.vue") },
    { path: "/titulos", component: () => import("./pages/Titulos.vue") },
    { path: "/importar", component: () => import("./pages/Importar.vue") },
    { path: "/config", component: () => import("./pages/Config.vue") },
    {
        path: "/config/taxas-clientes",
        component: () => import("./pages/ConfigTaxas.vue"),
    },
    {
        path: "/titulos/:id",
        component: () => import("./pages/TituloDetalhe.vue"),
    },
];
export const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import EditarTituloModal from "./EditarTituloModal.vue";
const router = useRouter();
const q = ref("");
const page = ref(1);
const pageSize = ref(50);
const rows = ref([]);
const totals = ref({
    total_registros: 0,
    total_bruto_local: 0,
    total_liquido: 0,
});
const msg = ref("");
const lastMsg = ref("");
const showModal = ref(false);
const tituloSelecionado = ref(null);
// Ordenação
const sortBy = ref("id");
const sortDir = ref("desc");
// Alternar ordenação ao clicar no cabeçalho
function toggleSort(col) {
    if (sortBy.value === col) {
        sortDir.value = sortDir.value === "asc" ? "desc" : "asc";
    }
    else {
        sortBy.value = col;
        sortDir.value = "asc";
    }
    carregar(1); // ao mudar ordenação, volta pra página 1
}
// Retorna a seta de ordenação para a coluna
function sortArrow(col) {
    if (sortBy.value !== col)
        return "";
    return sortDir.value === "asc" ? "▲" : "▼";
}
// Abrir modal de edição
function abrirEdicao(row) {
    tituloSelecionado.value = row;
    showModal.value = true;
}
// Fechar modal de edição
function fecharModal() {
    showModal.value = false;
}
// Ação após salvar edição
async function onSalvou() {
    await carregar(page.value);
    await loadLastMsg();
    fecharModal();
}
// Carregar a última mensagem de atualização
async function loadLastMsg() {
    try {
        // @ts-ignore
        const meta = await window.api.metaGet("last_overdue_run");
        if (meta?.value) {
            const parsed = JSON.parse(meta.value);
            // exemplo de mensagem: "03/11/2025 12:34 • 87 registros atualizados • corte 2025-11-03"
            const when = new Date(parsed.at);
            const hora = when.toLocaleString("pt-BR", {
                dateStyle: "short",
                timeStyle: "short",
            });
            lastMsg.value = `${hora} • ${parsed.updated} registros atualizados • corte ${parsed.date_cut}`;
        }
        else {
            lastMsg.value = "Ainda não processado.";
        }
    }
    catch {
        lastMsg.value = "";
    }
}
// Formatar número como moeda BRL
function fmt(n) {
    const v = Number(n ?? 0);
    if (!Number.isFinite(v))
        return "";
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
// Retorna classes CSS para o status
function statusClass(s) {
    const k = String(s ?? "PENDENTE").toUpperCase();
    switch (k) {
        case "JURÍDICO":
        case "JURIDICO": // aceitar sem acento
            return "bg-purple-100 text-purple-700 border border-purple-200";
        case "CANCELADA":
            return "bg-gray-300 text-gray-800 border border-gray-400";
        case "ATRASADO":
            return "bg-red-100 text-red-700 border border-red-200";
        case "PAGO":
            return "bg-green-100 text-green-700 border border-green-200";
        case "COBRANÇA":
        case "COBRANCA": // aceitar sem acento
            return "bg-amber-100 text-amber-800 border border-amber-200";
        default:
            // PENDENTE ou desconhecido
            return "bg-gray-100 text-gray-700 border border-gray-200";
    }
}
function statusLabel(s) {
    const raw = String(s ?? "")
        .trim()
        .toUpperCase();
    if (!raw)
        return "PENDENTE";
    // Mantém só os status oficiais
    if (raw === "JURÍDICO" || raw === "JURIDICO")
        return "JURÍDICO";
    if (raw === "CANCELADA")
        return "CANCELADA";
    if (raw === "ATRASADO")
        return "ATRASADO";
    if (raw === "PAGO")
        return "PAGO";
    if (raw === "COBRANÇA" || raw === "COBRANCA")
        return "COBRANÇA";
    // Qualquer coisa fora disso cai em PENDENTE
    return "PENDENTE";
}
// Navegar para página de detalhe
function visualizar(r) {
    router.push(`/titulos/${r.id}`);
}
//Formatar data para o padrão dd/mm/yyyy
function fmtDate(s) {
    if (!s)
        return "";
    // Se vier Date do Mongo
    if (s instanceof Date) {
        const y = s.getFullYear();
        const mo = String(s.getMonth() + 1).padStart(2, "0");
        const d = String(s.getDate()).padStart(2, "0");
        return `${d}/${mo}/${y}`;
    }
    // Se vier como tipo qualquer, força para string
    const str = String(s).trim();
    if (!str)
        return "";
    // ISO yyyy-mm-dd
    const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
        const [, y, mo, d] = m;
        return `${d}/${mo}/${y}`;
    }
    // Outro formato qualquer → devolve como veio
    return str;
}
// Função para carregar os dados
async function carregar(p) {
    if (p)
        page.value = p;
    msg.value = "Carregando...";
    try {
        // @ts-ignore
        const res = await window.api.titlesList({
            q: q.value,
            page: page.value,
            pageSize: pageSize.value,
            sortBy: sortBy.value,
            sortDir: sortDir.value,
        });
        rows.value = res?.rows ?? [];
        totals.value = res?.totals ?? totals.value;
        msg.value = `OK (${rows.value.length} itens)`;
    }
    catch (e) {
        console.error(e);
        msg.value = "Erro: " + (e?.message || e);
    }
}
// Funções de navegação de página
function next() {
    if (rows.value.length >= pageSize.value)
        carregar(page.value + 1);
}
// Funções de navegação de página
function prev() {
    if (page.value > 1)
        carregar(page.value - 1);
}
// Carregar dados ao montar o componente
onMounted(() => {
    loadLastMsg(), carregar(1);
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "p-6 space-y-4" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex items-end gap-3" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
if (__VLS_ctx.lastMsg) {
    // @ts-ignore
    [lastMsg,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border mb-5 border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    (__VLS_ctx.lastMsg);
    // @ts-ignore
    [lastMsg,];
}
__VLS_asFunctionalElement(__VLS_intrinsics.label, __VLS_intrinsics.label)({
    ...{ class: "block text-xs text-gray-500 mb-1" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    ...{ onKeydown: (...[$event]) => {
            __VLS_ctx.carregar(1);
            // @ts-ignore
            [carregar,];
        } },
    ...{ class: "border rounded px-3 py-2 text-sm w-80" },
    placeholder: "ex.: joão, NF-123",
});
(__VLS_ctx.q);
// @ts-ignore
[q,];
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.label, __VLS_intrinsics.label)({
    ...{ class: "block text-xs text-gray-500 mb-1" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    type: "number",
    min: "1",
    ...{ class: "border rounded px-3 py-2 text-sm w-24" },
});
(__VLS_ctx.page);
// @ts-ignore
[page,];
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.label, __VLS_intrinsics.label)({
    ...{ class: "block text-xs text-gray-500 mb-1" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.select, __VLS_intrinsics.select)({
    value: (__VLS_ctx.pageSize),
    ...{ class: "border rounded px-3 py-2 text-sm" },
});
// @ts-ignore
[pageSize,];
__VLS_asFunctionalElement(__VLS_intrinsics.option, __VLS_intrinsics.option)({
    value: (20),
});
__VLS_asFunctionalElement(__VLS_intrinsics.option, __VLS_intrinsics.option)({
    value: (50),
});
__VLS_asFunctionalElement(__VLS_intrinsics.option, __VLS_intrinsics.option)({
    value: (100),
});
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.carregar(1);
            // @ts-ignore
            [carregar,];
        } },
    ...{ class: "border rounded px-3 py-2 text-sm" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex items-center gap-6 text-sm text-gray-700" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
(__VLS_ctx.totals.total_registros);
// @ts-ignore
[totals,];
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
(__VLS_ctx.fmt(__VLS_ctx.totals.total_bruto_local));
// @ts-ignore
[totals, fmt,];
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
__VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
(__VLS_ctx.fmt(__VLS_ctx.totals.total_liquido));
// @ts-ignore
[totals, fmt,];
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "overflow-auto border rounded" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.table, __VLS_intrinsics.table)({
    ...{ class: "min-w-full text-sm" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.thead, __VLS_intrinsics.thead)({
    ...{ class: "bg-gray-100" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('status');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("status"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('cliente_nome');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("cliente_nome"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('documento');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("documento"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('destino_codigo');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("destino_codigo"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('valor_bruto_local');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-right p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("valor_bruto_local"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('valor_liquido');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-right p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("valor_liquido"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('data_vencimento');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("data_vencimento"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.toggleSort('paid_at');
            // @ts-ignore
            [toggleSort,];
        } },
    ...{ class: "text-left p-2 border-b cursor-pointer select-none" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "ml-1 text-[10px]" },
});
(__VLS_ctx.sortArrow("paid_at"));
// @ts-ignore
[sortArrow,];
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
for (const [r] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
    // @ts-ignore
    [rows,];
    __VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.visualizar(r);
                // @ts-ignore
                [visualizar,];
            } },
        key: (r.id),
        ...{ class: "odd:bg-white even:bg-gray-50 hover:bg-amber-50 cursor-pointer active:bg-amber-100 hover:shadow-sm transition-all" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "px-2 py-1 rounded text-xs font-semibold" },
        ...{ class: (__VLS_ctx.statusClass(r.status_final)) },
    });
    // @ts-ignore
    [statusClass,];
    (__VLS_ctx.statusLabel(r.status_final));
    // @ts-ignore
    [statusLabel,];
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    (r.cliente_nome);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    (r.documento);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    (r.destino_codigo);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b text-right" },
    });
    (__VLS_ctx.fmt(r.valor_bruto_local));
    // @ts-ignore
    [fmt,];
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b text-right" },
    });
    (__VLS_ctx.fmt(r.valor_liquido));
    // @ts-ignore
    [fmt,];
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    (__VLS_ctx.fmtDate(r.data_vencimento));
    // @ts-ignore
    [fmtDate,];
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    (__VLS_ctx.fmtDate(r.paid_at));
    // @ts-ignore
    [fmtDate,];
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "text-xs text-gray-700 line-clamp-2" },
    });
    (r.observacao[0]);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.abrirEdicao(r);
                // @ts-ignore
                [abrirEdicao,];
            } },
        ...{ class: "text-blue-600 hover:underline text-sm" },
    });
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex items-center gap-2" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.prev) },
    ...{ class: "border rounded px-2 py-1 text-sm" },
    disabled: (__VLS_ctx.page <= 1),
});
// @ts-ignore
[page, prev,];
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "text-sm text-gray-600" },
});
(__VLS_ctx.page);
// @ts-ignore
[page,];
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.next) },
    ...{ class: "border rounded px-2 py-1 text-sm" },
    disabled: (__VLS_ctx.rows.length < __VLS_ctx.pageSize),
});
// @ts-ignore
[pageSize, rows, next,];
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "text-xs text-gray-500 ml-2" },
});
(__VLS_ctx.rows.length);
// @ts-ignore
[rows,];
__VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "text-xs text-gray-500" },
});
(__VLS_ctx.msg);
// @ts-ignore
[msg,];
if (__VLS_ctx.showModal && __VLS_ctx.tituloSelecionado) {
    // @ts-ignore
    [showModal, tituloSelecionado,];
    /** @type {[typeof EditarTituloModal, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(EditarTituloModal, new EditarTituloModal({
        ...{ 'onClose': {} },
        ...{ 'onSaved': {} },
        titulo: (__VLS_ctx.tituloSelecionado),
    }));
    const __VLS_1 = __VLS_0({
        ...{ 'onClose': {} },
        ...{ 'onSaved': {} },
        titulo: (__VLS_ctx.tituloSelecionado),
    }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    let __VLS_3;
    let __VLS_4;
    const __VLS_5 = ({ close: {} },
        { onClose: (__VLS_ctx.fecharModal) });
    const __VLS_6 = ({ saved: {} },
        { onSaved: (__VLS_ctx.onSalvou) });
    // @ts-ignore
    [tituloSelecionado, fecharModal, onSalvou,];
    var __VLS_2;
}
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-end']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-5']} */ ;
/** @type {__VLS_StyleScopedClasses['border-amber-200']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-amber-50']} */ ;
/** @type {__VLS_StyleScopedClasses['p-3']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-amber-900']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['w-80']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['w-24']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-700']} */ ;
/** @type {__VLS_StyleScopedClasses['overflow-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['min-w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['select-none']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-[10px]']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['odd:bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['even:bg-gray-50']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-amber-50']} */ ;
/** @type {__VLS_StyleScopedClasses['cursor-pointer']} */ ;
/** @type {__VLS_StyleScopedClasses['active:bg-amber-100']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:shadow-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-700']} */ ;
/** @type {__VLS_StyleScopedClasses['line-clamp-2']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-blue-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:underline']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};

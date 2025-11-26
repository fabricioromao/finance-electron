/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import { ref, onMounted } from "vue";
const q = ref("");
const page = ref(1);
const pageSize = ref(50);
const total = ref(0);
const rows = ref([]);
const msg = ref("");
const novo = ref({
    cliente_nome: "",
    cliente_documento: "",
    csll_pct: null,
    ir_pct: null,
});
const novoBusca = ref("");
const sugestoes = ref([]);
async function carregar(p) {
    if (p)
        page.value = p;
    msg.value = "Carregando...";
    // @ts-ignore
    const res = await window.api.clientTaxList({
        q: q.value,
        page: page.value,
        pageSize: pageSize.value,
    });
    rows.value = res?.rows ?? [];
    total.value = res?.total ?? 0;
    msg.value = `OK (${rows.value.length} itens)`;
}
async function salvar(r, isNovo = false) {
    if (!r?.cliente_documento) {
        alert("Informe o documento (CPF/CNPJ)");
        return;
    }
    // normaliza números
    const payload = {
        cliente_id: r.cliente_id ?? null,
        cliente_documento: String(r.cliente_documento),
        cliente_nome: r.cliente_nome ?? null,
        csll_pct: r.csll_pct != null ? Number(r.csll_pct) : null,
        ir_pct: r.ir_pct != null ? Number(r.ir_pct) : null,
    };
    // @ts-ignore
    await window.api.clientTaxUpsert(payload);
    if (isNovo)
        novo.value = {
            cliente_nome: "",
            cliente_documento: "",
            csll_pct: null,
            ir_pct: null,
        };
    await carregar(page.value);
}
function next() {
    if (rows.value.length >= pageSize.value)
        carregar(page.value + 1);
}
function prev() {
    if (page.value > 1)
        carregar(page.value - 1);
}
// sugestões vindas da base de títulos
async function buscarClientesBase() {
    // @ts-ignore
    sugestoes.value = await window.api.clientTaxClientesDistinct({
        q: novoBusca.value,
        limit: 100,
    });
}
function preencherDoSugestao(c) {
    novo.value.cliente_nome = c.cliente_nome;
    novo.value.cliente_documento = c.cliente_documento;
}
onMounted(() => carregar(1));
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
__VLS_asFunctionalElement(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
    ...{ class: "text-xl font-bold" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex gap-2 items-end" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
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
    placeholder: "nome ou documento",
});
(__VLS_ctx.q);
// @ts-ignore
[q,];
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.carregar(1);
            // @ts-ignore
            [carregar,];
        } },
    ...{ class: "border rounded px-3 py-2 text-sm" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "ml-auto flex items-center gap-2" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    ...{ class: "border rounded px-2 py-1 text-sm" },
    placeholder: "buscar na base de títulos",
});
(__VLS_ctx.novoBusca);
// @ts-ignore
[novoBusca,];
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.buscarClientesBase) },
    ...{ class: "border rounded px-2 py-1 text-sm" },
});
// @ts-ignore
[buscarClientesBase,];
if (__VLS_ctx.sugestoes.length) {
    // @ts-ignore
    [sugestoes,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "border rounded p-2 text-xs bg-gray-50" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "font-semibold mb-1" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex flex-wrap gap-2" },
    });
    for (const [c] of __VLS_getVForSourceType((__VLS_ctx.sugestoes))) {
        // @ts-ignore
        [sugestoes,];
        __VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ onClick: (...[$event]) => {
                    if (!(__VLS_ctx.sugestoes.length))
                        return;
                    __VLS_ctx.preencherDoSugestao(c);
                    // @ts-ignore
                    [preencherDoSugestao,];
                } },
            key: (c.cliente_documento),
            ...{ class: "px-2 py-1 border rounded hover:bg-gray-100" },
        });
        (c.cliente_nome);
        (c.cliente_documento);
    }
}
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
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-right p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-right p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
    ...{ class: "text-left p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
for (const [r, i] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
    // @ts-ignore
    [rows,];
    __VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
        key: (i),
        ...{ class: "odd:bg-white even:bg-gray-50" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.input)({
        ...{ class: "border rounded px-2 py-1 w-72" },
    });
    (r.cliente_nome);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.input)({
        ...{ class: "border rounded px-2 py-1 w-56" },
    });
    (r.cliente_documento);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b text-right" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.input)({
        type: "number",
        step: "0.01",
        ...{ class: "border rounded px-2 py-1 w-28 text-right" },
    });
    (r.csll_pct);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b text-right" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.input)({
        type: "number",
        step: "0.01",
        ...{ class: "border rounded px-2 py-1 w-28 text-right" },
    });
    (r.ir_pct);
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b text-xs text-gray-600" },
    });
    (r.updated_at || "");
    __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
        ...{ class: "p-2 border-b" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.salvar(r);
                // @ts-ignore
                [salvar,];
            } },
        ...{ class: "text-blue-600 hover:underline" },
    });
}
__VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
    ...{ class: "bg-amber-50" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    ...{ class: "border rounded px-2 py-1 w-72" },
    placeholder: "Novo cliente — Nome",
});
(__VLS_ctx.novo.cliente_nome);
// @ts-ignore
[novo,];
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    ...{ class: "border rounded px-2 py-1 w-56" },
    placeholder: "CPF/CNPJ",
});
(__VLS_ctx.novo.cliente_documento);
// @ts-ignore
[novo,];
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b text-right" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    type: "number",
    step: "0.01",
    ...{ class: "border rounded px-2 py-1 w-28 text-right" },
    placeholder: "ex: 3",
});
(__VLS_ctx.novo.csll_pct);
// @ts-ignore
[novo,];
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b text-right" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    type: "number",
    step: "0.01",
    ...{ class: "border rounded px-2 py-1 w-28 text-right" },
    placeholder: "ex: 1.5",
});
(__VLS_ctx.novo.ir_pct);
// @ts-ignore
[novo,];
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b text-xs text-gray-600" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
    ...{ class: "p-2 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.salvar(__VLS_ctx.novo, true);
            // @ts-ignore
            [salvar, novo,];
        } },
    ...{ class: "text-green-700 hover:underline" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "flex items-center gap-2" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (__VLS_ctx.prev) },
    ...{ class: "border rounded px-2 py-1 text-sm" },
    disabled: (__VLS_ctx.page <= 1),
});
// @ts-ignore
[prev, page,];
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
[rows, next, pageSize,];
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
    ...{ class: "text-xs text-gray-500 ml-2" },
});
(__VLS_ctx.total);
// @ts-ignore
[total,];
__VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "text-xs text-gray-500" },
});
(__VLS_ctx.msg);
// @ts-ignore
[msg,];
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
/** @type {__VLS_StyleScopedClasses['items-end']} */ ;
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
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-gray-50']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-1']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['overflow-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['min-w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['odd:bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['even:bg-gray-50']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-72']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-56']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-28']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-28']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-blue-600']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:underline']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-amber-50']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-72']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-56']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-28']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['w-28']} */ ;
/** @type {__VLS_StyleScopedClasses['text-right']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-green-700']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:underline']} */ ;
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

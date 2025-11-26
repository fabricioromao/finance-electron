/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import * as XLSX from "xlsx";
import { ref } from "vue";
const msg = ref("");
const rows = ref([]);
const columns = ref([]);
const preview = ref([]);
const filename = ref("");
// Carrega o arquivo Excel e extrai os dados da PRIMEIRA aba
async function onFile(e) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file)
        return;
    filename.value = file.name;
    msg.value = "Lendo arquivo…";
    const data = await file.arrayBuffer();
    // raw:true mantém números como número; cellDates:true tenta retornar Date
    const wb = XLSX.read(data, { type: "array", raw: true, cellDates: true });
    const firstSheetName = wb.SheetNames[0];
    if (!firstSheetName) {
        msg.value = "Nenhuma aba encontrada na planilha.";
        rows.value = [];
        columns.value = [];
        preview.value = [];
        return;
    }
    const ws = wb.Sheets[firstSheetName];
    // defval:null evita 'undefined' — padroniza ausentes como null
    const matrix = XLSX.utils.sheet_to_json(ws, {
        header: 1,
        defval: null,
    });
    if (!matrix.length) {
        msg.value = "A aba está vazia.";
        rows.value = [];
        columns.value = [];
        preview.value = [];
        return;
    }
    // Encontra a primeira linha não-vazia para ser o cabeçalho
    let headerRowIdx = -1;
    for (let i = 0; i < matrix.length; i++) {
        const row = matrix[i] || [];
        const hasSomething = row.some((v) => v !== null && String(v).trim() !== "");
        if (hasSomething) {
            headerRowIdx = i;
            break;
        }
    }
    if (headerRowIdx === -1) {
        msg.value = "Não foi possível identificar o cabeçalho.";
        rows.value = [];
        columns.value = [];
        preview.value = [];
        return;
    }
    // Cria o cabeçalho (nomes de coluna)
    const rawHeader = (matrix[headerRowIdx] || []);
    const header = rawHeader.map((h) => (h == null ? "" : String(h).trim()));
    // Corpo começa na linha seguinte ao cabeçalho
    const body = matrix.slice(headerRowIdx + 1);
    const arr = body
        .map((r) => {
        const o = {};
        header.forEach((h, i) => {
            if (!h)
                return;
            const val = i < r.length ? r[i] : null;
            o[h] = val;
        });
        return o;
    })
        // mantém apenas linhas com ao menos um valor relevante
        .filter((r) => Object.values(r).some((v) => v !== null && String(v).trim() !== ""));
    rows.value = arr;
    columns.value = header.filter((h) => h); // remove colunas vazias
    preview.value = arr.slice(0, 20);
    msg.value = `Carregado: ${arr.length} linhas (aba: ${firstSheetName}).`;
}
// Importa os dados para o banco
async function importar() {
    if (!rows.value.length)
        return;
    msg.value = "Importando...";
    try {
        // Dados 100% serializáveis (sem undefined/NaN/objetos não clonáveis)
        const safeRows = rows.value.map((r) => {
            const out = {};
            for (const [k, v] of Object.entries(r)) {
                let val = v;
                if (val instanceof Date) {
                    // normaliza Date para YYYY-MM-DD (UTC)
                    val = new Date(Date.UTC(val.getFullYear(), val.getMonth(), val.getDate()))
                        .toISOString()
                        .slice(0, 10);
                }
                if (typeof val === "number" && !Number.isFinite(val))
                    val = null;
                if (val === undefined)
                    val = null;
                if (val &&
                    typeof val === "object" &&
                    !(val instanceof String) &&
                    !(val instanceof Number) &&
                    !(val instanceof Date)) {
                    try {
                        val = JSON.parse(JSON.stringify(val));
                    }
                    catch {
                        val = String(val);
                    }
                }
                out[String(k)] = val;
            }
            return out;
        });
        // @ts-ignore - exposto no preload
        const res = await window.api.importSaveRows({
            filename: filename.value,
            rows: safeRows,
        });
        msg.value = `OK: ${res.imported} linhas importadas (origem #${res.origemId}).`;
    }
    catch (e) {
        console.error(e);
        msg.value = "Erro ao importar: " + (e?.message || e);
    }
}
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
__VLS_asFunctionalElement(__VLS_intrinsics.input)({
    ...{ onChange: (__VLS_ctx.onFile) },
    type: "file",
    accept: ".xlsx,.xls",
    ...{ class: "block" },
});
// @ts-ignore
[onFile,];
if (__VLS_ctx.columns.length) {
    // @ts-ignore
    [columns,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "border rounded p-3" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "overflow-auto" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.table, __VLS_intrinsics.table)({
        ...{ class: "min-w-full text-sm" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.thead, __VLS_intrinsics.thead)({});
    __VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({});
    for (const [c] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
        // @ts-ignore
        [columns,];
        __VLS_asFunctionalElement(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            key: (c),
            ...{ class: "text-left border-b p-1" },
        });
        (c);
    }
    __VLS_asFunctionalElement(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
    for (const [row, i] of __VLS_getVForSourceType((__VLS_ctx.preview))) {
        // @ts-ignore
        [preview,];
        __VLS_asFunctionalElement(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
            key: (i),
        });
        for (const [c] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
            // @ts-ignore
            [columns,];
            __VLS_asFunctionalElement(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                key: (c),
                ...{ class: "border-b p-1" },
            });
            (row[c]);
        }
    }
}
if (__VLS_ctx.rows.length) {
    // @ts-ignore
    [rows,];
    __VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (__VLS_ctx.importar) },
        ...{ class: "border rounded px-3 py-2" },
    });
    // @ts-ignore
    [importar,];
}
__VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "text-sm text-gray-600" },
});
(__VLS_ctx.msg);
// @ts-ignore
[msg,];
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['p-3']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['overflow-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['min-w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['p-1']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};

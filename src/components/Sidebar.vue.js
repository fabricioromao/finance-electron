/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import { ref } from "vue";
import { useRoute } from "vue-router";
const route = useRoute();
const mainItems = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/titulos", label: "Títulos" },
];
// Submenu de Config: inclua aqui suas páginas existentes (reset, meta, etc.)
const configItems = [
    { to: "/config/", label: "Reset / Manutenção" }, // ex.: truncate/hard reset
    { to: "/importar", label: "Importar" },
    { to: "/config/taxas-clientes", label: "Taxas por Cliente (CSLL/IR)" }, // NOVA
];
// Abre automaticamente se já está em /config
const showConfig = ref(route.path.startsWith("/config"));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
    ...{ class: "h-full w-64 border-r bg-white/80 backdrop-blur-sm flex flex-col" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "px-4 py-4 border-b" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
    ...{ class: "text-lg font-semibold" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.p, __VLS_intrinsics.p)({
    ...{ class: "text-xs text-gray-500" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
    ...{ class: "p-2 flex-1" },
});
for (const [i] of __VLS_getVForSourceType((__VLS_ctx.mainItems))) {
    // @ts-ignore
    [mainItems,];
    const __VLS_0 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.RouterLink, ]} */ ;
    // @ts-ignore
    RouterLink;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        key: (i.to),
        to: (i.to),
        ...{ class: "block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100" },
        ...{ class: (__VLS_ctx.route.path.startsWith(i.to)
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-700') },
    }));
    const __VLS_2 = __VLS_1({
        key: (i.to),
        to: (i.to),
        ...{ class: "block px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100" },
        ...{ class: (__VLS_ctx.route.path.startsWith(i.to)
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-700') },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    const { default: __VLS_4 } = __VLS_3.slots;
    // @ts-ignore
    [route,];
    (i.label);
    var __VLS_3;
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "mt-2" },
});
__VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.showConfig = !__VLS_ctx.showConfig;
            // @ts-ignore
            [showConfig, showConfig,];
        } },
    ...{ class: "w-full text-left px-3 py-2 rounded-md text-sm font-medium flex justify-between hover:bg-gray-100" },
    ...{ class: (__VLS_ctx.route.path.startsWith('/config')
            ? 'bg-gray-100 text-gray-900'
            : 'text-gray-700') },
});
// @ts-ignore
[route,];
__VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
(__VLS_ctx.showConfig ? "▾" : "▸");
// @ts-ignore
[showConfig,];
if (__VLS_ctx.showConfig) {
    // @ts-ignore
    [showConfig,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "ml-4 mt-1 space-y-1" },
    });
    for (const [c] of __VLS_getVForSourceType((__VLS_ctx.configItems))) {
        // @ts-ignore
        [configItems,];
        const __VLS_5 = {}.RouterLink;
        /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.RouterLink, ]} */ ;
        // @ts-ignore
        RouterLink;
        // @ts-ignore
        const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
            key: (c.to),
            to: (c.to),
            ...{ class: "block px-3 py-2 rounded-md text-xs font-medium hover:bg-gray-100" },
            ...{ class: (__VLS_ctx.route.path.startsWith(c.to)
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600') },
        }));
        const __VLS_7 = __VLS_6({
            key: (c.to),
            to: (c.to),
            ...{ class: "block px-3 py-2 rounded-md text-xs font-medium hover:bg-gray-100" },
            ...{ class: (__VLS_ctx.route.path.startsWith(c.to)
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-600') },
        }, ...__VLS_functionalComponentArgsRest(__VLS_6));
        const { default: __VLS_9 } = __VLS_8.slots;
        // @ts-ignore
        [route,];
        (c.label);
        var __VLS_8;
    }
}
__VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "p-3 text-xs text-gray-500 border-t" },
});
/** @type {__VLS_StyleScopedClasses['h-full']} */ ;
/** @type {__VLS_StyleScopedClasses['w-64']} */ ;
/** @type {__VLS_StyleScopedClasses['border-r']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white/80']} */ ;
/** @type {__VLS_StyleScopedClasses['backdrop-blur-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-col']} */ ;
/** @type {__VLS_StyleScopedClasses['px-4']} */ ;
/** @type {__VLS_StyleScopedClasses['py-4']} */ ;
/** @type {__VLS_StyleScopedClasses['border-b']} */ ;
/** @type {__VLS_StyleScopedClasses['text-lg']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['p-2']} */ ;
/** @type {__VLS_StyleScopedClasses['flex-1']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-md']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
/** @type {__VLS_StyleScopedClasses['w-full']} */ ;
/** @type {__VLS_StyleScopedClasses['text-left']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-md']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-4']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-1']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-1']} */ ;
/** @type {__VLS_StyleScopedClasses['block']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded-md']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-gray-100']} */ ;
/** @type {__VLS_StyleScopedClasses['p-3']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['border-t']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};

/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import { onMounted, ref, defineComponent, h } from "vue";
import { useRoute, useRouter } from "vue-router";
const route = useRoute();
const router = useRouter();
const item = ref(null);
/** KV com parsing de "[Original] Rótulo amigável"
 *  Mostra:
 *   - Linha 1: Rótulo amigável (cinza mais forte)
 *   - Linha 2: [Original] menor e cinza claro
 */
const KV = defineComponent({
    name: "KV",
    props: {
        label: { type: String, required: true },
        value: { required: false },
    },
    setup(props) {
        const raw = props.label ?? "";
        let original = "";
        let friendly = raw;
        // Se o label começa com [Original] extrai e o restante vira amigável
        const m = raw.match(/^\s*\[([^\]]+)\]\s*(.*)$/);
        if (m) {
            original = m[1] || "";
            friendly = m[2] || "";
        }
        return () => h("div", { class: "text-sm text-gray-700 flex py-1" }, [
            // Coluna do rótulo (duas linhas)
            h("div", { class: "w-56 pr-3" }, [
                h("div", { class: "text-gray-700 font-medium leading-tight" }, friendly || (original ? original : raw)),
                original
                    ? h("div", { class: "text-xs text-gray-400 leading-tight" }, `[${original}]`)
                    : null,
            ]),
            // Valor
            h("div", { class: "flex-1 font-medium break-words" }, props.value !== null &&
                props.value !== undefined &&
                props.value !== ""
                ? String(props.value)
                : "—"),
        ]);
    },
});
function voltar() {
    if (history.length > 1)
        router.back();
    else
        router.push("/titulos");
}
function orDash(v) {
    return v !== null && v !== undefined && v !== "" ? v : "—";
}
function statusClass(s) {
    // força string, mesmo que venha número, null ou objeto
    const k = s == null || s === "" ? "PENDENTE" : String(s).toUpperCase();
    switch (k) {
        case "PAGO":
            return "bg-green-100 text-green-700 border border-green-200";
        case "COBRANÇA":
            return "bg-amber-100 text-amber-800 border border-amber-200";
        case "JURÍDICO":
        case "JURIDICO":
            return "bg-purple-100 text-purple-700 border border-purple-200";
        case "CANCELADA":
        case "CANCELADO":
            return "bg-gray-300 text-gray-800 border border-gray-400";
        case "ATRASADO":
            return "bg-red-100 text-red-700 border border-red-200";
        // casos antigos / legados (se ainda existirem no banco)
        case "BAIXA":
            return "bg-blue-100 text-blue-700 border border-blue-200";
        case "PARCIAL":
            return "bg-amber-100 text-amber-800 border border-amber-200";
        case "RENEGOCIADO":
            return "bg-purple-100 text-purple-700 border border-purple-200";
        default:
            return "bg-gray-100 text-gray-700 border border-gray-200";
    }
}
function fmt(n, mode = "num") {
    const v = Number(n ?? 0);
    if (!Number.isFinite(v))
        return "";
    if (mode === "money")
        return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    return v.toLocaleString("pt-BR");
}
function fmtDate(s) {
    if (!s)
        return "";
    const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m)
        return s;
    const [, y, mo, d] = m;
    return `${d}/${mo}/${y}`;
}
onMounted(async () => {
    try {
        const id = String(route.params.id); // agora SEMPRE string
        // @ts-ignore
        const data = await window.api.titleGet({ id });
        if (!data) {
            console.warn("[TituloDetalhe] título não encontrado para id", id);
        }
        item.value = data;
    }
    catch (e) {
        console.error("[TituloDetalhe] erro ao carregar título:", e);
    }
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_directives;
if (__VLS_ctx.item) {
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "p-6 space-y-4" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex items-center justify-between" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({
        ...{ class: "text-xl font-bold" },
    });
    (__VLS_ctx.item.id);
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (__VLS_ctx.voltar) },
        ...{ class: "border rounded px-3 py-2 text-sm hover:bg-gray-50" },
    });
    // @ts-ignore
    [voltar,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white space-y-2" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "flex items-center gap-3" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "px-2 py-1 rounded text-xs font-semibold" },
        ...{ class: (__VLS_ctx.statusClass(__VLS_ctx.item.status_final)) },
    });
    // @ts-ignore
    [item, statusClass,];
    (Array.isArray(__VLS_ctx.item.status_final)
        ? __VLS_ctx.item.status_final[0]
        : __VLS_ctx.item.status_final || "PENDENTE");
    // @ts-ignore
    [item, item, item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "text-sm text-gray-600" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    (__VLS_ctx.orDash(__VLS_ctx.item.documento));
    // @ts-ignore
    [item, orDash,];
    __VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    (__VLS_ctx.orDash(__VLS_ctx.item.destino_codigo));
    // @ts-ignore
    [item, orDash,];
    if (__VLS_ctx.item.destino_nome) {
        // @ts-ignore
        [item,];
        __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (__VLS_ctx.item.destino_nome);
        // @ts-ignore
        [item,];
    }
    if (__VLS_ctx.item.observacao_state) {
        // @ts-ignore
        [item,];
        __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "text-sm text-gray-700" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
        (__VLS_ctx.item.observacao_state);
        // @ts-ignore
        [item,];
        if (__VLS_ctx.item.observacao_updated_at) {
            // @ts-ignore
            [item,];
            __VLS_asFunctionalElement(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "text-xs text-gray-400" },
            });
            (__VLS_ctx.item.observacao_updated_at);
            // @ts-ignore
            [item,];
        }
    }
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "grid grid-cols-1 md:grid-cols-2 gap-4" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_0 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        label: "[IdCliente] Cliente ID",
        value: (__VLS_ctx.item.cliente_id),
    }));
    const __VLS_2 = __VLS_1({
        label: "[IdCliente] Cliente ID",
        value: (__VLS_ctx.item.cliente_id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    // @ts-ignore
    [item,];
    const __VLS_5 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
        label: "[NombreCliente] Nome",
        value: (__VLS_ctx.item.cliente_nome),
    }));
    const __VLS_7 = __VLS_6({
        label: "[NombreCliente] Nome",
        value: (__VLS_ctx.item.cliente_nome),
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    // @ts-ignore
    [item,];
    const __VLS_10 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
        label: "[DocumentoCliente] Documento (Cliente)",
        value: (__VLS_ctx.item.cliente_documento),
    }));
    const __VLS_12 = __VLS_11({
        label: "[DocumentoCliente] Documento (Cliente)",
        value: (__VLS_ctx.item.cliente_documento),
    }, ...__VLS_functionalComponentArgsRest(__VLS_11));
    // @ts-ignore
    [item,];
    const __VLS_15 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
        label: "[Responsável] Responsável",
        value: (__VLS_ctx.item.responsavel),
    }));
    const __VLS_17 = __VLS_16({
        label: "[Responsável] Responsável",
        value: (__VLS_ctx.item.responsavel),
    }, ...__VLS_functionalComponentArgsRest(__VLS_16));
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_20 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        label: "[NotaFiscalLegal] Documento (NF)",
        value: (__VLS_ctx.item.documento),
    }));
    const __VLS_22 = __VLS_21({
        label: "[NotaFiscalLegal] Documento (NF)",
        value: (__VLS_ctx.item.documento),
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    // @ts-ignore
    [item,];
    const __VLS_25 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
        label: "[Comprobante] Comprovante",
        value: (__VLS_ctx.item.comprovante),
    }));
    const __VLS_27 = __VLS_26({
        label: "[Comprobante] Comprovante",
        value: (__VLS_ctx.item.comprovante),
    }, ...__VLS_functionalComponentArgsRest(__VLS_26));
    // @ts-ignore
    [item,];
    const __VLS_30 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
        label: "[Concepto] Descrição",
        value: (__VLS_ctx.item.descricao),
    }));
    const __VLS_32 = __VLS_31({
        label: "[Concepto] Descrição",
        value: (__VLS_ctx.item.descricao),
    }, ...__VLS_functionalComponentArgsRest(__VLS_31));
    // @ts-ignore
    [item,];
    const __VLS_35 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_36 = __VLS_asFunctionalComponent(__VLS_35, new __VLS_35({
        label: "[CodigoDestino] Destino Código",
        value: (__VLS_ctx.item.destino_codigo),
    }));
    const __VLS_37 = __VLS_36({
        label: "[CodigoDestino] Destino Código",
        value: (__VLS_ctx.item.destino_codigo),
    }, ...__VLS_functionalComponentArgsRest(__VLS_36));
    // @ts-ignore
    [item,];
    const __VLS_40 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        label: "[NombreDestino] Destino Nome",
        value: (__VLS_ctx.item.destino_nome),
    }));
    const __VLS_42 = __VLS_41({
        label: "[NombreDestino] Destino Nome",
        value: (__VLS_ctx.item.destino_nome),
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    // @ts-ignore
    [item,];
    const __VLS_45 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
        label: "[Situação] Situação (planilha)",
        value: (__VLS_ctx.item.status_planilha),
    }));
    const __VLS_47 = __VLS_46({
        label: "[Situação] Situação (planilha)",
        value: (__VLS_ctx.item.status_planilha),
    }, ...__VLS_functionalComponentArgsRest(__VLS_46));
    // @ts-ignore
    [item,];
    const __VLS_50 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
        label: "[—] Status (base)",
        value: (__VLS_ctx.item.status),
    }));
    const __VLS_52 = __VLS_51({
        label: "[—] Status (base)",
        value: (__VLS_ctx.item.status),
    }, ...__VLS_functionalComponentArgsRest(__VLS_51));
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_55 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_56 = __VLS_asFunctionalComponent(__VLS_55, new __VLS_55({
        label: "[Moneda] Moeda",
        value: (__VLS_ctx.item.moeda),
    }));
    const __VLS_57 = __VLS_56({
        label: "[Moneda] Moeda",
        value: (__VLS_ctx.item.moeda),
    }, ...__VLS_functionalComponentArgsRest(__VLS_56));
    // @ts-ignore
    [item,];
    const __VLS_60 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
        label: "[Tipo de Cambio Factura] TC Fatura",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.cambio_fatura, 'num')),
    }));
    const __VLS_62 = __VLS_61({
        label: "[Tipo de Cambio Factura] TC Fatura",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.cambio_fatura, 'num')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_61));
    // @ts-ignore
    [item, fmt,];
    const __VLS_65 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_66 = __VLS_asFunctionalComponent(__VLS_65, new __VLS_65({
        label: "[ImportePendienteOriginal] Bruto (original)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_bruto_original, 'money')),
    }));
    const __VLS_67 = __VLS_66({
        label: "[ImportePendienteOriginal] Bruto (original)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_bruto_original, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_66));
    // @ts-ignore
    [item, fmt,];
    const __VLS_70 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
        label: "[ImportePendienteLocal] Bruto (local)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_bruto_local, 'money')),
    }));
    const __VLS_72 = __VLS_71({
        label: "[ImportePendienteLocal] Bruto (local)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_bruto_local, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_71));
    // @ts-ignore
    [item, fmt,];
    const __VLS_75 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_76 = __VLS_asFunctionalComponent(__VLS_75, new __VLS_75({
        label: "[Valor Líquido] Líquido",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_liquido, 'money')),
    }));
    const __VLS_77 = __VLS_76({
        label: "[Valor Líquido] Líquido",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_liquido, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_76));
    // @ts-ignore
    [item, fmt,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_80 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
        label: "[Retenção Contratual] Retenção Contratual",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_contratual, 'money')),
    }));
    const __VLS_82 = __VLS_81({
        label: "[Retenção Contratual] Retenção Contratual",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_contratual, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_81));
    // @ts-ignore
    [item, fmt,];
    const __VLS_85 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_86 = __VLS_asFunctionalComponent(__VLS_85, new __VLS_85({
        label: "[CSLL] CSLL",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_csll, 'money')),
    }));
    const __VLS_87 = __VLS_86({
        label: "[CSLL] CSLL",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_csll, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_86));
    // @ts-ignore
    [item, fmt,];
    const __VLS_90 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
        label: "[IR] IR",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_ir, 'money')),
    }));
    const __VLS_92 = __VLS_91({
        label: "[IR] IR",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.retencao_ir, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_91));
    // @ts-ignore
    [item, fmt,];
    const __VLS_95 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_96 = __VLS_asFunctionalComponent(__VLS_95, new __VLS_95({
        label: "[DiferenciaCambio] Dif. Câmbio",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_cambio, 'money')),
    }));
    const __VLS_97 = __VLS_96({
        label: "[DiferenciaCambio] Dif. Câmbio",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_cambio, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_96));
    // @ts-ignore
    [item, fmt,];
    const __VLS_100 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
        label: "[ImportePendienteLocalFechaFactura] Valor local na emissão",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_local_na_emissao, 'money')),
    }));
    const __VLS_102 = __VLS_101({
        label: "[ImportePendienteLocalFechaFactura] Valor local na emissão",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_local_na_emissao, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_101));
    // @ts-ignore
    [item, fmt,];
    const __VLS_105 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_106 = __VLS_asFunctionalComponent(__VLS_105, new __VLS_105({
        label: "[DiferenciaValoracionLocal] Dif. Valoração (local)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_valoracao_local, 'money')),
    }));
    const __VLS_107 = __VLS_106({
        label: "[DiferenciaValoracionLocal] Dif. Valoração (local)",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_valoracao_local, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_106));
    // @ts-ignore
    [item, fmt,];
    const __VLS_110 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
        label: "[TCRevaluo] TC Reval",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.tc_reval, 'num')),
    }));
    const __VLS_112 = __VLS_111({
        label: "[TCRevaluo] TC Reval",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.tc_reval, 'num')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_111));
    // @ts-ignore
    [item, fmt,];
    const __VLS_115 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_116 = __VLS_asFunctionalComponent(__VLS_115, new __VLS_115({
        label: "[TC Registro] TC Registro",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.tc_registro, 'num')),
    }));
    const __VLS_117 = __VLS_116({
        label: "[TC Registro] TC Registro",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.tc_registro, 'num')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_116));
    // @ts-ignore
    [item, fmt,];
    const __VLS_120 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
        label: "[Importe Fra ML a fecha Registro] Valor ML na data do registro",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_ml_data_registro, 'money')),
    }));
    const __VLS_122 = __VLS_121({
        label: "[Importe Fra ML a fecha Registro] Valor ML na data do registro",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_ml_data_registro, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_121));
    // @ts-ignore
    [item, fmt,];
    const __VLS_125 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_126 = __VLS_asFunctionalComponent(__VLS_125, new __VLS_125({
        label: "[Diferencia Valoracion] Dif. Valoração",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_valoracao, 'money')),
    }));
    const __VLS_127 = __VLS_126({
        label: "[Diferencia Valoracion] Dif. Valoração",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.dif_valoracao, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_126));
    // @ts-ignore
    [item, fmt,];
    const __VLS_130 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_131 = __VLS_asFunctionalComponent(__VLS_130, new __VLS_130({
        label: "[ValorActual] Valor Atual",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_atual, 'money')),
    }));
    const __VLS_132 = __VLS_131({
        label: "[ValorActual] Valor Atual",
        value: (__VLS_ctx.fmt(__VLS_ctx.item.valor_atual, 'money')),
    }, ...__VLS_functionalComponentArgsRest(__VLS_131));
    // @ts-ignore
    [item, fmt,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_135 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
        label: "[FechaFactura] Emissão",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_emissao)),
    }));
    const __VLS_137 = __VLS_136({
        label: "[FechaFactura] Emissão",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_emissao)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_136));
    // @ts-ignore
    [item, fmtDate,];
    const __VLS_140 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_141 = __VLS_asFunctionalComponent(__VLS_140, new __VLS_140({
        label: "[FechaVencimiento] Vencimento",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_vencimento)),
    }));
    const __VLS_142 = __VLS_141({
        label: "[FechaVencimiento] Vencimento",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_vencimento)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_141));
    // @ts-ignore
    [item, fmtDate,];
    const __VLS_145 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_146 = __VLS_asFunctionalComponent(__VLS_145, new __VLS_145({
        label: "[FechaTransaccion] Transação",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_transacao)),
    }));
    const __VLS_147 = __VLS_146({
        label: "[FechaTransaccion] Transação",
        value: (__VLS_ctx.fmtDate(__VLS_ctx.item.data_transacao)),
    }, ...__VLS_functionalComponentArgsRest(__VLS_146));
    // @ts-ignore
    [item, fmtDate,];
    const __VLS_150 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_151 = __VLS_asFunctionalComponent(__VLS_150, new __VLS_150({
        label: "[AntiguedadDia] Dias atraso",
        value: (__VLS_ctx.item.dias_atraso),
    }));
    const __VLS_152 = __VLS_151({
        label: "[AntiguedadDia] Dias atraso",
        value: (__VLS_ctx.item.dias_atraso),
    }, ...__VLS_functionalComponentArgsRest(__VLS_151));
    // @ts-ignore
    [item,];
    const __VLS_155 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_156 = __VLS_asFunctionalComponent(__VLS_155, new __VLS_155({
        label: "[AntiguedadMes] Meses atraso",
        value: (__VLS_ctx.item.meses_atraso),
    }));
    const __VLS_157 = __VLS_156({
        label: "[AntiguedadMes] Meses atraso",
        value: (__VLS_ctx.item.meses_atraso),
    }, ...__VLS_functionalComponentArgsRest(__VLS_156));
    // @ts-ignore
    [item,];
    const __VLS_160 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_161 = __VLS_asFunctionalComponent(__VLS_160, new __VLS_160({
        label: "[Aging (em dias)] Aging (em dias)",
        value: (__VLS_ctx.item.aging_dias),
    }));
    const __VLS_162 = __VLS_161({
        label: "[Aging (em dias)] Aging (em dias)",
        value: (__VLS_ctx.item.aging_dias),
    }, ...__VLS_functionalComponentArgsRest(__VLS_161));
    // @ts-ignore
    [item,];
    const __VLS_165 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_166 = __VLS_asFunctionalComponent(__VLS_165, new __VLS_165({
        label: "[Faixas] Faixas",
        value: (__VLS_ctx.item.faixa_atraso),
    }));
    const __VLS_167 = __VLS_166({
        label: "[Faixas] Faixas",
        value: (__VLS_ctx.item.faixa_atraso),
    }, ...__VLS_functionalComponentArgsRest(__VLS_166));
    // @ts-ignore
    [item,];
    const __VLS_170 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_171 = __VLS_asFunctionalComponent(__VLS_170, new __VLS_170({
        label: "[Fator] Fator",
        value: (__VLS_ctx.item.fator),
    }));
    const __VLS_172 = __VLS_171({
        label: "[Fator] Fator",
        value: (__VLS_ctx.item.fator),
    }, ...__VLS_functionalComponentArgsRest(__VLS_171));
    // @ts-ignore
    [item,];
    const __VLS_175 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_176 = __VLS_asFunctionalComponent(__VLS_175, new __VLS_175({
        label: "[PMR x Cliente] PMR x Cliente",
        value: (__VLS_ctx.item.pmr_cliente),
    }));
    const __VLS_177 = __VLS_176({
        label: "[PMR x Cliente] PMR x Cliente",
        value: (__VLS_ctx.item.pmr_cliente),
    }, ...__VLS_functionalComponentArgsRest(__VLS_176));
    // @ts-ignore
    [item,];
    const __VLS_180 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_181 = __VLS_asFunctionalComponent(__VLS_180, new __VLS_180({
        label: "[mês] Mês",
        value: (__VLS_ctx.item.mes),
    }));
    const __VLS_182 = __VLS_181({
        label: "[mês] Mês",
        value: (__VLS_ctx.item.mes),
    }, ...__VLS_functionalComponentArgsRest(__VLS_181));
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    const __VLS_185 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_186 = __VLS_asFunctionalComponent(__VLS_185, new __VLS_185({
        label: "[TransaccionContable] Transação contábil",
        value: (__VLS_ctx.item.transacao_contabil),
    }));
    const __VLS_187 = __VLS_186({
        label: "[TransaccionContable] Transação contábil",
        value: (__VLS_ctx.item.transacao_contabil),
    }, ...__VLS_functionalComponentArgsRest(__VLS_186));
    // @ts-ignore
    [item,];
    const __VLS_190 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_191 = __VLS_asFunctionalComponent(__VLS_190, new __VLS_190({
        label: "[CodigoCuenta] Código conta",
        value: (__VLS_ctx.item.codigo_conta),
    }));
    const __VLS_192 = __VLS_191({
        label: "[CodigoCuenta] Código conta",
        value: (__VLS_ctx.item.codigo_conta),
    }, ...__VLS_functionalComponentArgsRest(__VLS_191));
    // @ts-ignore
    [item,];
    const __VLS_195 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_196 = __VLS_asFunctionalComponent(__VLS_195, new __VLS_195({
        label: "[RegistroFiscal] Registro fiscal",
        value: (__VLS_ctx.item.registro_fiscal),
    }));
    const __VLS_197 = __VLS_196({
        label: "[RegistroFiscal] Registro fiscal",
        value: (__VLS_ctx.item.registro_fiscal),
    }, ...__VLS_functionalComponentArgsRest(__VLS_196));
    // @ts-ignore
    [item,];
    const __VLS_200 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_201 = __VLS_asFunctionalComponent(__VLS_200, new __VLS_200({
        label: "[ID] ID",
        value: (__VLS_ctx.item.id),
    }));
    const __VLS_202 = __VLS_201({
        label: "[ID] ID",
        value: (__VLS_ctx.item.id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_201));
    // @ts-ignore
    [item,];
    const __VLS_205 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_206 = __VLS_asFunctionalComponent(__VLS_205, new __VLS_205({
        label: "[Origem_Arquivo_ID] Origem Arquivo ID",
        value: (__VLS_ctx.item.origem_arquivo_id),
    }));
    const __VLS_207 = __VLS_206({
        label: "[Origem_Arquivo_ID] Origem Arquivo ID",
        value: (__VLS_ctx.item.origem_arquivo_id),
    }, ...__VLS_functionalComponentArgsRest(__VLS_206));
    // @ts-ignore
    [item,];
    const __VLS_210 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_211 = __VLS_asFunctionalComponent(__VLS_210, new __VLS_210({
        label: "[JOIN] Status Final",
        value: (__VLS_ctx.item.status_final),
    }));
    const __VLS_212 = __VLS_211({
        label: "[JOIN] Status Final",
        value: (__VLS_ctx.item.status_final),
    }, ...__VLS_functionalComponentArgsRest(__VLS_211));
    // @ts-ignore
    [item,];
    const __VLS_215 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_216 = __VLS_asFunctionalComponent(__VLS_215, new __VLS_215({
        label: "[Estado] Obs (estado)",
        value: (__VLS_ctx.item.observacao_state),
    }));
    const __VLS_217 = __VLS_216({
        label: "[Estado] Obs (estado)",
        value: (__VLS_ctx.item.observacao_state),
    }, ...__VLS_functionalComponentArgsRest(__VLS_216));
    // @ts-ignore
    [item,];
    const __VLS_220 = {}.KV;
    /** @type {[typeof __VLS_components.KV, ]} */ ;
    // @ts-ignore
    KV;
    // @ts-ignore
    const __VLS_221 = __VLS_asFunctionalComponent(__VLS_220, new __VLS_220({
        label: "[Estado] Obs atualizado em",
        value: (__VLS_ctx.item.observacao_updated_at),
    }));
    const __VLS_222 = __VLS_221({
        label: "[Estado] Obs atualizado em",
        value: (__VLS_ctx.item.observacao_updated_at),
    }, ...__VLS_functionalComponentArgsRest(__VLS_221));
    // @ts-ignore
    [item,];
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rounded border p-4 bg-white md:col-span-2" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "font-semibold mb-2" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "text-sm text-gray-700 whitespace-pre-wrap" },
    });
    (__VLS_ctx.orDash(__VLS_ctx.item.observacao));
    // @ts-ignore
    [item, orDash,];
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "p-6 text-sm text-gray-600" },
    });
}
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-between']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xl']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['px-3']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['hover:bg-gray-50']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['space-y-2']} */ ;
/** @type {__VLS_StyleScopedClasses['flex']} */ ;
/** @type {__VLS_StyleScopedClasses['items-center']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-3']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['py-1']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-700']} */ ;
/** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-400']} */ ;
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-2']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-4']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['rounded']} */ ;
/** @type {__VLS_StyleScopedClasses['border']} */ ;
/** @type {__VLS_StyleScopedClasses['p-4']} */ ;
/** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
/** @type {__VLS_StyleScopedClasses['md:col-span-2']} */ ;
/** @type {__VLS_StyleScopedClasses['font-semibold']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-700']} */ ;
/** @type {__VLS_StyleScopedClasses['whitespace-pre-wrap']} */ ;
/** @type {__VLS_StyleScopedClasses['p-6']} */ ;
/** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-600']} */ ;
const __VLS_export = (await import('vue')).defineComponent({});
export default {};

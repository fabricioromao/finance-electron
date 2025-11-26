export {}

declare global {
  interface Window {
    api: {
      importSaveRows(arg: {
        filename: string
        rows: Record<string, any>[]
      }): Promise<{ imported: number; origemId: string }>

      titlesList(arg: {
        q?: string
        page?: number
        pageSize?: number
        sortBy?: string
        sortDir?: "asc" | "desc"
      }): Promise<{
        rows: any[]
        totals: {
          total_registros: number
          total_bruto_local: number
          total_liquido: number
        }
        page: number
        pageSize: number
      }>

      titleGet(arg: { id: string }): Promise<any>
      titleGetState(arg: {
        documento: string
        destino_codigo?: string
      }): Promise<any>
      titleSetState(arg: {
        documento: string
        destino_codigo?: string
        status?: string
        observacao?: string
        paid_at?: string | null
      }): Promise<{ ok: true }>

      dbReset(arg: {
        mode: "soft" | "hard"
        keepState?: boolean
        password?: string
      }): Promise<{
        ok: boolean
        mode: string
        keepState?: boolean
        error?: string
      }>

      titlesMarkOverdue(): Promise<{
        ok: boolean
        updated: number
        date: string
      }>

      metaGet(
        key: string
      ): Promise<{ value: string; updated_at: string } | null>

      clientTaxUpsert(arg: {
        cliente_id?: number | null
        cliente_documento: string
        cliente_nome?: string | null
        csll_pct?: number | null
        ir_pct?: number | null
      }): Promise<{ ok: true }>

      clientTaxGet(arg: { cliente_documento: string }): Promise<any>

      clientTaxList(arg: {
        q?: string
        page?: number
        pageSize?: number
      }): Promise<{ rows: any[]; total: number }>

      clientTaxClientesDistinct(arg: {
        q?: string
        limit?: number
      }): Promise<{ cliente_documento: string; cliente_nome: string }[]>

      ping(): Promise<string>
    }
  }
}

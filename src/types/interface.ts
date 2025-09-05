export interface storeState<ResponseData> {
    data: null | ResponseData[],
    status: "loading" | "fulfilled" | "rejected"
    error: string | null
}
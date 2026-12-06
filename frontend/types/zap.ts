export interface Zap {
    id: string,
    name: string,
    userId: number,
    trigger: {
        type: {
            id: string,
            name: string
        }
    },
    actions: {
        id: string,
        actionId: string,
        sortingOrder: number,
        type: {
            name: string
        }
    }[]
}

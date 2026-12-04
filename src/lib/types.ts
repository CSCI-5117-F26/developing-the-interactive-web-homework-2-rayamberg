export type Todo = {
    uid: string,
    id: string,
    text: string,
    isDone: boolean,
    createdAt: Date
    category?: string
};

/* Our Todo's category */
export type Category = {
    id: string,
    uid: string,
    name: string
};
/* returns the error text on error or null if no errors */
export function validateTodoText(text: string): string | null {
    const TODOTEXT_MAX = 200;
    if (!text) return 'Todo cannot be empty';
    if (text.length > TODOTEXT_MAX) return `Todo text too long. ${TODOTEXT_MAX} chars max please`;
    return null;   
}

export function validateCatName(name: string): string | null {
    const CATNAME_MAX = 15;
    if (!name) return 'Category cannot be empty';
    if (name.length > CATNAME_MAX) return `Category name too long. ${CATNAME_MAX} chars max please`;
    return null;
}
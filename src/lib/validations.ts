/* returns the error text on error or null if no errors */
export function validateTodoText(text: string): string | null {
    const TODOTEXT_MAX = 200;
    if (!text) return 'Todo cannot be empty';
    if (text.length > TODOTEXT_MAX) return 'Todo text too long. 200 chars max please';
    return null;   
}
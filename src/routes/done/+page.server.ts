import { getAuthedUser } from '#lib/server/auth-helpers.js';
import { getTodos } from '#lib/server/db.ts'

export async function load(event) {
    // auth check. 
    const user = getAuthedUser(event.locals);
    const uid = String(user.id);

    // get completed todos
    return { todos: await getTodos(uid, { isDone: true }) };
}
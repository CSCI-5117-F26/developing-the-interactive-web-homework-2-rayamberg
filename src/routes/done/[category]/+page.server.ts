import { getAuthedUser } from '#lib/server/auth-helpers.js';
import { catColl, getCategories, getTodos, setDone} from '#lib/server/db.ts'
import { error } from '@sveltejs/kit';

export async function load(event) {
    // auth check. 
    const user = getAuthedUser(event.locals);
    const uid = String(user.id);
    
    //category check
    const category = await catColl.findOne({ uid, name: event.params.category});
    if (!category) {
        error(404, 'No category found.')
    }
        
    return { 
        todos: await getTodos(uid, {isDone: true, category: category.name}),
        categories: await getCategories(uid),
        category: category.name
     };
}
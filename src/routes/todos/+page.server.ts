import { getAuthedUser } from '#lib/server/auth-helpers.js';
import { createCategory, createTodo, deleteCategory, getCategories, getTodos, setDone} from '#lib/server/db.ts'
import { validateCatName, validateTodoText } from '#lib/validations.js';
import { fail } from '@sveltejs/kit';

export async function load(event) {
	// auth check. 
	const user = getAuthedUser(event.locals);
	const uid = String(user.id);
	// get all todos where isDone is false (i.e. incomplete)
    return { 
		todos: await getTodos(uid, {isDone: false}),
		categories: await getCategories(uid)
	 };
}

export const actions = {
	create: async ({ locals, request }) => {
		const data = await request.formData();
        const text = String(data.get('text'));
		const user = getAuthedUser(locals);
		const uid = String(user.id);

		const error = validateTodoText(text);
		if ( error ) return fail(400, { error: error });

		await createTodo(uid, text);
	},
	toggleDone: async ({ locals, request }) => {
		const data = await request.formData();
		const id = String(data.get('id'));
		const user = getAuthedUser(locals);
		const uid = String(user.id);
		//convert isDone's value from string to boolean
		const isDone = data.get('isDone') === 'true';

		await setDone(uid, id, isDone);
	},
    createCat: async ({ locals, request }) => {
        const data = await request.formData();
        const name = String(data.get('name'));
        const user = getAuthedUser(locals);
        const uid = String(user.id);

		const error = validateCatName(name);
		if (error) return fail(400, {error: error} );

        await createCategory(uid, name);
    },
	deleteCat: async ({ locals, request }) => {
		const data = await request.formData();
		const id = String(data.get('id'));
		const user = getAuthedUser(locals);
		const uid = String(user.id);

		await deleteCategory(uid, id);
	}
};
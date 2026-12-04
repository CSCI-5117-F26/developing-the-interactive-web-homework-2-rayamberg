/* Following instructions from https://www.mongodb.com/docs/drivers/node/current/connect/mongoclient/, although ignoring the stableapi params */
import type { Category, Todo } from '#lib/types.js';
import { MongoClient, ObjectId } from 'mongodb';
import { MONGODB_URI } from '$app/env/private';
import { error } from '@sveltejs/kit';
import { attachDatabasePool } from "@vercel/functions";

export const client = new MongoClient(MONGODB_URI);
const DB_NAME = 'faire';

export const db = client.db(DB_NAME);
export const todosColl = db.collection('todos');
export const catColl = db.collection('categories');
attachDatabasePool(client);

/* getTodos() by default will return ALL todos. If you want just the active todos (not completed)
, then call getTodos({isDone: false}) and if you want only completed todos, call it with 
{isDone: true} */
export async function getTodos(uid: string, { isDone, category }: { isDone?: boolean, category?: string } = {}): Promise<Todo[]> {
   let filter = {
      uid,
      ...(isDone !== undefined && { isDone }),
      ...(category && { category })
   };

   /* we need to await toArray() since reading from find() returns one at a time for time 
   efficiency. We also sort by most recent, hence createdAt: -1 in the filter */
   const todos = await todosColl.find(filter).sort({ createdAt: -1 }).toArray();

   /* The id of each mongo doc is actually of type ObjectId. We want to convert this to a 
   string. Let's return that array instead.*/
   return todos.map((todo) => ({
      id: todo._id.toString(),
      uid: todo.uid,
      text: todo.text,
      isDone: todo.isDone,
      createdAt: todo.createdAt,
      ...(todo.category && { category: todo.category })
   }));
}
export async function getTodo(uid: string, id: string): Promise<Todo> {
   const todo = await todosColl.findOne({ _id: new ObjectId(id), uid });
   if (!todo) error(404, 'Could not find todo.');

   return {
      id: todo._id.toString(),
      uid: todo.uid,
      text: todo.text,
      isDone: todo.isDone,
      createdAt: todo.createdAt,
      ...(todo.category && { category: todo.category })
   }
}

export async function createTodo(uid: string, text: string, category?: string): Promise<void> {
   let newTodo = {
      uid,
      text,
      isDone: false,
      createdAt: new Date()
   };

   //googled this one: this adds category key and value only if category is passed.
   newTodo = { ...newTodo, ...(category && { category }) }

   await todosColl.insertOne(newTodo);
}

export async function updateTodo(uid: string, id: string, text: string): Promise<void> {
   const result = await todosColl.updateOne(
      { _id: new ObjectId(id), uid },
      { $set: { text } }
   );

   if (result.matchedCount == 0) {
      error(400, 'Could not update todo')
   }
}

export async function setDone(uid: string, id: string, isDone: boolean): Promise<void> {
   const result = await todosColl.updateOne(
      { _id: new ObjectId(id), uid },
      { $set: { isDone } }
   );

   /* This condition will be met if the delete doesn't go through, which could mean funny 
   business, e.g. user trying to delete another user's todo, or something else */
   if (result.matchedCount == 0) {
      error(400, 'Count not  mark todo as done!')
   }
}

export async function getCategories(uid: string): Promise<Category[]> {
   const cats = await catColl.find({ uid }).toArray();

   return cats.map((cat) => ({
      id: cat._id.toString(),
      uid: uid,
      name: cat.name
   }));
}

export async function createCategory(uid: string, name: string): Promise<void> {
   //still needs validation
   await catColl.insertOne({
      uid,
      name
   })
}

export async function deleteCategory(uid: string, id: string): Promise<void> {
   //get category to use its name later
   const cat = await catColl.findOne({_id: new ObjectId(id), uid });

   const result = await catColl.deleteOne({ _id: cat._id });

   if (result.deletedCount == 0) {
      error(400, 'Could not delete category');
   }

   // remove category from the todos that have it.
   await todosColl.updateMany(
      { uid, category: cat.name },
      { $unset: { category: "" }}
   );
}

export async function setCategory(uid: string, id: string, category: string): Promise<void> {
   if (category) {
      const result = await catColl.findOne({ uid, name: category });
      if (!result) {
         error(400, 'Invalid category');
      }
   }

   /* change category to new one. If we receive "" the user chose to unset the category */
   const updateFilter = category ? { $set: { category }} : { $unset: { category}};
   
   const result = await todosColl.updateOne({_id: new ObjectId(id), uid}, updateFilter);

   if (result.matchedCount == 0) error(400, 'Could not find todo');
}

/* returns true if the queried category exists in the user's category list, false otherwise */
export async function isInCategories(uid: string, category: string): Promise<boolean> {
  const result = await catColl.findOne({uid, name: category});

  return result !== null;
}
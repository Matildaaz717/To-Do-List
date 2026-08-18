import { v4 as uuidv4 } from "uuid";
import { redisClient } from "./redisClient";
import { Todo } from "./types";

const TODOS_KEY = "todos";

export async function getAllTodos(): Promise<Todo[]> {
  const raw = await redisClient.hGetAll(TODOS_KEY);
  const todos = Object.values(raw).map((item) => JSON.parse(item) as Todo);
  return todos.sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export async function createTodo(title: string): Promise<Todo> {
  const todo: Todo = {
    id: uuidv4(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  await redisClient.hSet(TODOS_KEY, todo.id, JSON.stringify(todo));
  return todo;
}

export async function updateTodo(
  id: string,
  changes: Partial<Pick<Todo, "title" | "completed">>
): Promise<Todo | null> {
  const raw = await redisClient.hGet(TODOS_KEY, id);
  if (!raw) return null;

  const current = JSON.parse(raw) as Todo;
  const updated: Todo = { ...current, ...changes };
  await redisClient.hSet(TODOS_KEY, id, JSON.stringify(updated));
  return updated;
}

export async function deleteTodo(id: string): Promise<boolean> {
  const deletedCount = await redisClient.hDel(TODOS_KEY, id);
  return deletedCount > 0;
}

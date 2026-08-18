import { Router, Request, Response } from "express";
import * as todoRepo from "./todoRepository";

export const router = Router();

// GET /api/todos
router.get("/todos", async (_req: Request, res: Response) => {
  const todos = await todoRepo.getAllTodos();
  res.json(todos);
});

// POST /api/todos { title: string }
router.post("/todos", async (req: Request, res: Response) => {
  const { title } = req.body as { title?: string };
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "El campo 'title' es requerido" });
  }
  const todo = await todoRepo.createTodo(title.trim());
  res.status(201).json(todo);
});

// PUT /api/todos/:id { title?: string, completed?: boolean }
router.put("/todos/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body as {
    title?: string;
    completed?: boolean;
  };

  const updated = await todoRepo.updateTodo(id, { title, completed });
  if (!updated) {
    return res.status(404).json({ error: "Todo no encontrada" });
  }
  res.json(updated);
});

// DELETE /api/todos/:id
router.delete("/todos/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await todoRepo.deleteTodo(id);
  if (!deleted) {
    return res.status(404).json({ error: "Todo no encontrada" });
  }
  res.status(204).send();
});

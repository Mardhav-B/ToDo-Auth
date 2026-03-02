import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  patchTodo,
  deleteTodo,
} from "../services/todoService";

interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: "admin" | "user";
  };
}

const createTodoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  dueDate: z
    .string()
    .datetime()
    .or(z.date())
    .transform((val) => new Date(val)),
  completed: z.boolean().default(false),
});

const updateTodoSchema = z.object({
  name: z.string().min(1).optional(),
  dueDate: z
    .string()
    .datetime()
    .or(z.date())
    .transform((val) => new Date(val))
    .optional(),
  completed: z.boolean().optional(),
});

const getParamId = (req: Request): string => {
  const { id } = req.params;

  if (!id || Array.isArray(id)) {
    throw new Error("Invalid ID parameter");
  }

  return id;
};

export const createTodoHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const parsed = createTodoSchema.parse(req.body);
    const todo = await createTodo(req.user.userId, parsed);

    res.status(201).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const getTodosHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const todos = await getTodos(req.user);

    res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    next(error);
  }
};

export const getTodoHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const id = getParamId(req);

    const todo = await getTodoById(id, req.user);

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTodoHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const id = getParamId(req);
    const parsed = updateTodoSchema.parse(req.body);

    const todo = await updateTodo(id, parsed, req.user);

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const patchTodoHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const id = getParamId(req);
    const parsed = updateTodoSchema.parse(req.body);

    const todo = await patchTodo(id, parsed, req.user);

    res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTodoHandler = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) throw new Error("Unauthorized");

    const id = getParamId(req);

    await deleteTodo(id, req.user);

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

import Todo from "../model/todomodel";
import { ITodo, IUpdateTodo } from "../types/todo";

interface IUserPayload {
  userId: string;
  role: "admin" | "user";
}
const checkAccess = (todoUserId: string, user: IUserPayload) => {
  if (user.role === "admin") return;

  if (todoUserId.toString() !== user.userId) {
    const error: any = new Error("Unauthorized access");
    error.statusCode = 403;
    throw error;
  }
};

export const createTodo = async (userId: string, data: ITodo) => {
  return await Todo.create({
    ...data,
    userId,
  });
};

export const getTodos = async (user: IUserPayload) => {
  if (user.role === "admin") {
    return await Todo.find().sort({ createdAt: -1 });
  }

  return await Todo.find({ userId: user.userId }).sort({
    createdAt: -1,
  });
};

export const getTodoById = async (id: string, user: IUserPayload) => {
  const todo = await Todo.findById(id);

  if (!todo) {
    const error: any = new Error("Todo not found");
    error.statusCode = 404;
    throw error;
  }

  checkAccess(todo.userId.toString(), user);

  return todo;
};

export const updateTodo = async (
  id: string,
  data: IUpdateTodo,
  user: IUserPayload,
) => {
  const todo = await Todo.findById(id);

  if (!todo) {
    const error: any = new Error("Todo not found");
    error.statusCode = 404;
    throw error;
  }

  checkAccess(todo.userId.toString(), user);

  return await Todo.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

export const patchTodo = async (
  id: string,
  data: IUpdateTodo,
  user: IUserPayload,
) => {
  const todo = await Todo.findById(id);

  if (!todo) {
    const error: any = new Error("Todo not found");
    error.statusCode = 404;
    throw error;
  }

  checkAccess(todo.userId.toString(), user);

  return await Todo.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true },
  );
};

export const deleteTodo = async (id: string, user: IUserPayload) => {
  const todo = await Todo.findById(id);

  if (!todo) {
    const error: any = new Error("Todo not found");
    error.statusCode = 404;
    throw error;
  }

  checkAccess(todo.userId.toString(), user);

  return await Todo.findByIdAndDelete(id);
};

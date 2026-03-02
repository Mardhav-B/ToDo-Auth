import { Router } from "express";
import {
  createTodoHandler,
  getTodosHandler,
  getTodoHandler,
  updateTodoHandler,
  patchTodoHandler,
  deleteTodoHandler,
} from "../controllers/todoController";
import { authenticate } from "../middlewares/authMiddleware";

const router = Router();

router.use(authenticate);
router.post("/", createTodoHandler);
router.get("/", getTodosHandler);
router.get("/:id", getTodoHandler);
router.put("/:id", updateTodoHandler);
router.patch("/:id", patchTodoHandler);
router.delete("/:id", deleteTodoHandler);

export default router;

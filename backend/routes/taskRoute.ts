import { Router } from "express"
import { createTask, removeTask, getTasks, getTaskByID, finishTask, updateTask } from "../controllers/taskController.js";
import { accessTokenMiddleware } from "../middleware/authMiddleware.js";

const taskRouter = Router()

taskRouter.post("/", accessTokenMiddleware, createTask)
taskRouter.put("/", accessTokenMiddleware, updateTask)
taskRouter.patch("/", accessTokenMiddleware, finishTask)
taskRouter.delete("/", accessTokenMiddleware, removeTask)
taskRouter.get("/", accessTokenMiddleware, getTasks)
taskRouter.get("/:id", accessTokenMiddleware, getTaskByID)

export default taskRouter;

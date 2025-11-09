import { Router } from "express"
import { updateAccount } from "../controllers/userController.js";
import { accessTokenMiddleware } from "../middleware/authMiddleware.js";

const userRouter = Router()

userRouter.put("/update", accessTokenMiddleware, updateAccount)

export default userRouter;

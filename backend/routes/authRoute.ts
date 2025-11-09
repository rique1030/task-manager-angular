import { Router } from "express"
import { loginUser, createUser } from "../controllers/authController.js";
import { refreshTokenMiddleware } from "../middleware/authMiddleware.js";

const authRouter = Router()

authRouter.post("/login", loginUser)
authRouter.post("/signup", createUser)
authRouter.post("/refresh", refreshTokenMiddleware)

export default authRouter;

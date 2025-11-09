import express from "express";
import userRouter from "./routes/userRoute.js";
import authRouter from "./routes/authRoute.js";
import taskRouter from "./routes/taskRoute.js";
import cors from "cors";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN }));

app.use(express.json());
app.get("/", (req, res) => {
   res.send("Hello World!");
});
app.use("/user", userRouter);
app.use("/auth", authRouter);
app.use("/task", taskRouter);

export default app;

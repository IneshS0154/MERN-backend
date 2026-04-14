import express from "express";

const app = express();

app.use(express.json());

// routes import
import userRouter from './routes/user.routes.js';

// routes declaration
app.use("/api/v1/users",userRouter);

// example route: https://localhost:4000/api/v1/users/register

export default app;
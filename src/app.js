import express from "express";
import interviewRoutes from "./routes/interview.routes.js";

const app = express();
app.use(express.json());

app.use("/api/interview", interviewRoutes);

export default app;

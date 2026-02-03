import express from "express";
import cors from "cors";
import interviewRoutes from "./routes/interview.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/interview", interviewRoutes);

export default app;

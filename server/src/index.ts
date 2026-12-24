import express from "express";
import { authRouter } from "./routes/auth.js";
import { quizzesRouter } from "./routes/quizzes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/quizzes", quizzesRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

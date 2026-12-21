import express from "express";
import { prisma } from "./db.js";
import { authRouter } from "./routes/auth.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/auth", authRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/quizzes", async (req, res) => {
  const quizzes = await prisma.quiz.findMany({
    select: {
      id: true,
      title: true,
      description: true,
      _count: { select: { questions: true } },
    },
  });
  res.json(quizzes);
});

app.get("/api/quizzes/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    res.status(400).json({ error: "Quiz id must be a number" });
    return;
  }

  const quiz = await prisma.quiz.findUnique({
    where: { id },
    include: { questions: { orderBy: { position: "asc" } } },
  });

  if (!quiz) {
    res.status(404).json({ error: "Quiz not found" });
    return;
  }

  res.json(quiz);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const quizzesRouter = Router();

const questionSchema = z.object({
  text: z.string().min(1, "Question text is required"),
  codeExample: z.string().optional(),
  options: z.array(z.string().min(1)).length(4, "Each question needs exactly 4 options"),
  correctIndex: z.number().int().min(0).max(3),
  category: z.string().min(1, "Category is required"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
});

const quizSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  questions: z.array(questionSchema).min(1, "A quiz needs at least 1 question"),
});

function parseId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

quizzesRouter.get("/", async (req, res) => {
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

quizzesRouter.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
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

quizzesRouter.post("/", requireAuth, async (req, res) => {
  const result = quizSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }

  const { title, description, questions } = result.data;

  const quiz = await prisma.quiz.create({
    data: {
      title,
      description,
      ownerId: res.locals.userId,
      questions: {
        create: questions.map((question, index) => ({
          ...question,
          position: index + 1,
        })),
      },
    },
    include: { questions: { orderBy: { position: "asc" } } },
  });

  res.status(201).json(quiz);
});

quizzesRouter.put("/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Quiz id must be a number" });
    return;
  }

  const result = quizSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: result.error.issues[0].message });
    return;
  }

  const existing = await prisma.quiz.findUnique({ where: { id } });
  if (!existing) {
    res.status(404).json({ error: "Quiz not found" });
    return;
  }

  if (existing.ownerId !== res.locals.userId) {
    res.status(403).json({ error: "You can only change your own quizzes" });
    return;
  }

  const { title, description, questions } = result.data;

  const quiz = await prisma.quiz.update({
    where: { id },
    data: {
      title,
      description,
      questions: {
        deleteMany: {},
        create: questions.map((question, index) => ({
          ...question,
          position: index + 1,
        })),
      },
    },
    include: { questions: { orderBy: { position: "asc" } } },
  });

  res.json(quiz);
});

quizzesRouter.delete("/:id", requireAuth, async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Quiz id must be a number" });
    return;
  }

  const existing = await prisma.quiz.findUnique({ where: { id } });
  if (!existing) {
    res.status(404).json({ error: "Quiz not found" });
    return;
  }

  if (existing.ownerId !== res.locals.userId) {
    res.status(403).json({ error: "You can only delete your own quizzes" });
    return;
  }

  await prisma.quiz.delete({ where: { id } });
  res.status(204).end();
});
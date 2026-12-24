import { prisma } from "./db.js";
import { questions } from "./data/questions.js";

async function main() {
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@codequiz.dev" },
    update: {},
    create: {
      email: "demo@codequiz.dev",
      passwordHash: "not-a-real-hash",
    },
  });

  await prisma.quiz.deleteMany({ where: { ownerId: demoUser.id } });

  const categories = [...new Set(questions.map((question) => question.category))];

  for (const category of categories) {
    const questionsInCategory = questions.filter(
      (question) => question.category === category,
    );

    await prisma.quiz.create({
      data: {
        title: `${category} Interview Questions`,
        description: `Starter questions about ${category}`,
        ownerId: demoUser.id,
        questions: {
          create: questionsInCategory.map((question, index) => ({
            ...question,
            position: index + 1,
          })),
        },
      },
    });

    console.log(`${category}: ${questionsInCategory.length} questions`);
  }

  console.log(`Seed done: ${categories.length} quizzes, ${questions.length} questions`);
}

await main();
await prisma.$disconnect();

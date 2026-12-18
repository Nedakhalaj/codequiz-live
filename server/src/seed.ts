import { prisma } from "./db.js";

async function main() {
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      email: "demo@codequiz.dev",
      passwordHash: "not-a-real-hash",
    },
  });

  await prisma.quiz.create({
    data: {
      title: "iOS and JavaScript Basics",
      description: "Starter interview questions",
      ownerId: user.id,
      questions: {
        create: [
          {
            text: "What does the weak keyword do in Swift?",
            options: [
              "It creates a strong reference",
              "It does not increase the reference count",
              "It makes the variable a constant",
              "It copies the object",
            ],
            correctIndex: 1,
            category: "iOS",
            position: 1,
          },
          {
            text: "Which of these is a value type in Swift?",
            options: ["class", "struct", "closure", "actor"],
            correctIndex: 1,
            category: "iOS",
            position: 2,
          },
          {
            text: "What does this code print?",
            codeExample: "console.log(typeof null);",
            options: ['"null"', '"object"', '"undefined"', '"number"'],
            correctIndex: 1,
            category: "JavaScript",
            difficulty: "MEDIUM",
            position: 3,
          },
        ],
      },
    },
  });

  console.log("Seed done: 1 user, 1 quiz, 3 questions");
}

await main();
await prisma.$disconnect();
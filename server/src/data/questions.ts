export type Category = "iOS" | "JavaScript" | "TypeScript" | "React" | "Node" | "SQL" | "Git";

export type SeedQuestion = {
  text: string;
  codeExample?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  category: Category;
  difficulty?: "EASY" | "MEDIUM" | "HARD";
};

export const questions: SeedQuestion[] = [
  // iOS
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
  },
  {
    text: "Which of these is a value type in Swift?",
    options: ["class", "struct", "closure", "actor"],
    correctIndex: 1,
    category: "iOS",
  },
  {
    text: "What is an optional in Swift?",
    options: [
      "A function with default arguments",
      "A variable that can never change",
      "A value that can be nil",
      "A type that only exists in SwiftUI",
    ],
    correctIndex: 2,
    category: "iOS",
  },
  {
    text: "Which property wrapper lets a child view change a @State value owned by its parent?",
    options: ["@Published", "@Environment", "@Binding", "@AppStorage"],
    correctIndex: 2,
    category: "iOS",
    difficulty: "MEDIUM",
  },

  // JavaScript
  {
    text: "What does this code print?",
    codeExample: "console.log(typeof null);",
    options: ['"null"', '"object"', '"undefined"', '"number"'],
    correctIndex: 1,
    category: "JavaScript",
    difficulty: "MEDIUM",
  },
  {
    text: "What does this code print?",
    codeExample: 'console.log(1 == "1", 1 === "1");',
    options: ["true true", "true false", "false true", "false false"],
    correctIndex: 1,
    category: "JavaScript",
  },
  {
    text: "What happens when this code runs?",
    codeExample: "const x = 5;\nx = 10;",
    options: [
      "x becomes 10",
      "x stays 5 and there is no error",
      "undefined is printed",
      "TypeError: Assignment to constant variable",
    ],
    correctIndex: 3,
    category: "JavaScript",
  },
  {
    text: "In which order are the letters printed?",
    codeExample: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',
    options: ["A B C", "A C B", "B A C", "C A B"],
    correctIndex: 1,
    category: "JavaScript",
    difficulty: "MEDIUM",
  },

  // TypeScript
  {
    text: "What does the ? mean in name?: string",
    options: [
      "The property is optional",
      "The property is private",
      "The property can only be null",
      "The property is read-only",
    ],
    correctIndex: 0,
    category: "TypeScript",
  },
  {
    text: "Which values can this variable hold?",
    codeExample: "let value: string | number;",
    options: [
      "Only strings",
      "Only numbers",
      "A string or a number",
      "An array of strings and numbers",
    ],
    correctIndex: 2,
    category: "TypeScript",
  },
  {
    text: "What does TypeScript do with this code?",
    codeExample: 'let age: number = "33";',
    options: [
      "It converts the text to the number 33",
      "It shows a type error",
      "It runs the code with no warning",
      "It changes the type of age to string",
    ],
    correctIndex: 1,
    category: "TypeScript",
  },
  {
    text: "What happens to TypeScript types when the code is compiled to JavaScript?",
    options: [
      "They are checked again in the browser",
      "They make the code run faster",
      "They are removed",
      "They are sent to the server",
    ],
    correctIndex: 2,
    category: "TypeScript",
    difficulty: "MEDIUM",
  },

  // React
  {
    text: "What does useState return?",
    options: [
      "Only the current value",
      "The current value and a function to update it",
      "A promise",
      "A DOM element",
    ],
    correctIndex: 1,
    category: "React",
  },
  {
    text: "When does this effect run?",
    codeExample: "useEffect(() => {\n  loadQuizzes();\n}, []);",
    options: [
      "After every render",
      "Never",
      "Only when the page closes",
      "Once, after the component first appears",
    ],
    correctIndex: 3,
    category: "React",
    difficulty: "MEDIUM",
  },
  {
    text: "Why does React need a key when it renders a list?",
    options: [
      "To style each item",
      "To sort the list",
      "To make the items clickable",
      "To know which items changed, were added or were removed",
    ],
    correctIndex: 3,
    category: "React",
  },
  {
    text: "How does a parent component pass data to a child component?",
    options: ["With props", "With useEffect", "With CSS classes", "With localStorage"],
    correctIndex: 0,
    category: "React",
  },

  // Node
  {
    text: "What is middleware in Express?",
    options: [
      "A database for Express",
      "A function that runs between the request and the route handler",
      "A tool to build React apps",
      "A type of HTTP status code",
    ],
    correctIndex: 1,
    category: "Node",
  },
  {
    text: "Which HTTP status code means that something was created?",
    options: ["200", "201", "400", "404"],
    correctIndex: 1,
    category: "Node",
  },
  {
    text: "What is the difference between npm and npx?",
    options: [
      "npm installs packages, npx runs a command from a package",
      "They do exactly the same thing",
      "npx installs packages, npm runs them",
      "npm is for Node and npx is only for React",
    ],
    correctIndex: 0,
    category: "Node",
  },

  // SQL
  {
    text: "Which SQL command reads data from a table?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    correctIndex: 2,
    category: "SQL",
  },
  {
    text: "What is a primary key?",
    options: [
      "A column that uniquely identifies each row",
      "The first column in every table",
      "The login for the database",
      "A column that is allowed to be empty",
    ],
    correctIndex: 0,
    category: "SQL",
  },
  {
    text: "What does this query return?",
    codeExample: 'SELECT title FROM "Quiz" WHERE "ownerId" = 3;',
    options: [
      "All quizzes",
      "The titles of the quizzes owned by user 3",
      "The number of quizzes",
      "The email of user 3",
    ],
    correctIndex: 1,
    category: "SQL",
    difficulty: "MEDIUM",
  },

  // Git
  {
    text: "What does git commit do?",
    options: [
      "It sends your changes to GitHub",
      "It saves a snapshot of the staged changes in your local repository",
      "It creates a new branch",
      "It downloads changes from GitHub",
    ],
    correctIndex: 1,
    category: "Git",
  },
  {
    text: "What is a .gitignore file for?",
    options: [
      "It lists files that Git should not track",
      "It deletes old commits",
      "It hides the repository on GitHub",
      "It stores your GitHub login",
    ],
    correctIndex: 0,
    category: "Git",
  },
  {
    text: "What is the difference between git pull and git push?",
    options: [
      "pull uploads your commits, push downloads changes",
      "pull downloads changes from the remote, push uploads your commits",
      "Both upload your commits",
      "Both delete branches",
    ],
    correctIndex: 1,
    category: "Git",
  },
];
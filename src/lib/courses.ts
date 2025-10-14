export type Question = {
  id: string;
  text: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  content: ({ type: "paragraph"; text: string } | { type: "code"; code: string })[];
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
  quiz: Question[];
};

export type Course = Module[];

export const pythonCourse: Course = [
  {
    id: "module-1",
    title: "Introduction to Python",
    description: "Start your journey with the basics of Python.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "What is Python?",
        content: [
          {
            type: "paragraph",
            text: "Python is a high-level, interpreted, general-purpose programming language. Its design philosophy emphasizes code readability with the use of significant indentation. It is dynamically-typed and garbage-collected.",
          },
          {
            type: "paragraph",
            text: "It supports multiple programming paradigms, including structured (particularly procedural), object-oriented, and functional programming. Let's look at the classic 'Hello, World!' example.",
          },
          {
            type: "code",
            code: 'print("Hello, World!")',
          },
        ],
      },
      {
        id: "lesson-1-2",
        title: "Variables and Data Types",
        content: [
          {
            type: "paragraph",
            text: "In Python, variables are created when you assign a value to it. You don't need to declare them explicitly. Python has several standard data types.",
          },
          {
            type: "paragraph",
            text: "Common data types include integers (int), floating-point numbers (float), strings (str), and booleans (bool).",
          },
          {
            type: "code",
            code: `# A variable of type integer
x = 5

# A variable of type float
y = 2.5

# A variable of type string
greeting = "Hello, PyLearn"

# A variable of type boolean
is_learning = True`,
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-1-1",
        text: "What function is used to display output in Python?",
        options: [
          { id: "opt1", text: "display()" },
          { id: "opt2", text: "print()" },
          { id: "opt3", text: "output()" },
          { id: "opt4", text: "show()" },
        ],
        correctOptionId: "opt2",
        explanation: "The `print()` function is the standard way to output text or variable values to the console in Python."
      },
      {
        id: "q-1-2",
        text: "Which of the following is NOT a standard data type in Python?",
        options: [
          { id: "opt1", text: "int" },
          { id: "opt2", text: "char" },
          { id: "opt3", text: "float" },
          { id: "opt4", text: "str" },
        ],
        correctOptionId: "opt2",
        explanation: "While other languages have a `char` type for single characters, Python treats single characters as strings of length 1."
      },
    ],
  },
  {
    id: "module-2",
    title: "Control Flow",
    description: "Learn how to control the flow of your programs.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Conditional Statements",
        content: [
          {
            type: "paragraph",
            text: "Conditional statements (if, elif, else) allow you to execute certain blocks of code based on whether a condition is true or false.",
          },
          {
            type: "code",
            code: `temperature = 25

if temperature > 30:
    print("It's a hot day!")
elif temperature > 20:
    print("It's a pleasant day.")
else:
    print("It might be cold.")`,
          },
        ],
      },
      {
        id: "lesson-2-2",
        title: "Loops",
        content: [
          {
            type: "paragraph",
            text: "Loops are used to execute a block of code repeatedly. Python has two main types of loops: `for` loops and `while` loops.",
          },
          {
            type: "paragraph",
            text: "A `for` loop is used for iterating over a sequence (like a list, tuple, dictionary, set, or string).",
          },
          {
            type: "code",
            code: `# A for loop iterating through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)`,
          },
          {
            type: "paragraph",
            text: "A `while` loop continues as long as a condition is true.",
          },
          {
            type: "code",
            code: `# A while loop
count = 0
while count < 5:
    print(f"Count is {count}")
    count += 1`
          }
        ],
      },
    ],
    quiz: [
      {
        id: "q-2-1",
        text: "Which keyword is used to add another condition to an `if` statement?",
        options: [
          { id: "opt1", text: "or if" },
          { id: "opt2", text: "else if" },
          { id: "opt3", text: "elif" },
          { id: "opt4", text: "then" },
        ],
        correctOptionId: "opt3",
        explanation: "Python uses `elif` (short for 'else if') to check multiple conditions in sequence."
      },
    ],
  },
  {
    id: "module-3",
    title: "Functions & Modules",
    description: "Organize your code with functions and modules.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Defining Functions",
        content: [
            {
                type: "paragraph",
                text: "Functions are reusable blocks of code that perform a specific task. You define a function using the `def` keyword."
            },
            {
                type: "code",
                code: `def greet(name):
    """This function greets the person passed in as a parameter."""
    print(f"Hello, {name}!")

# Calling the function
greet("Alice")`
            }
        ]
      }
    ],
    quiz: [
       {
        id: "q-3-1",
        text: "What keyword is used to define a function in Python?",
        options: [
          { id: "opt1", text: "function" },
          { id: "opt2", text: "def" },
          { id: "opt3", text: "fun" },
          { id: "opt4", text: "define" },
        ],
        correctOptionId: "opt2",
        explanation: "The `def` keyword is used to start a function definition in Python."
      },
    ]
  }
];

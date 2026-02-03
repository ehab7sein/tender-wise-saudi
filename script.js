const quizData = [
  {
    question: "Which keyword is used to define a class in C#?",
    answers: ["class", "struct", "define", "object"],
    correctIndex: 0,
  },
  {
    question: "What is the correct entry point method signature in a C# console app?",
    answers: [
      "static void Main(string[] args)",
      "public start()",
      "void main()",
      "static int Start()",
    ],
    correctIndex: 0,
  },
  {
    question: "Which type is used to represent a true/false value?",
    answers: ["bool", "byte", "string", "char"],
    correctIndex: 0,
  },
  {
    question: "What does the 'using' directive primarily do?",
    answers: [
      "Imports namespaces",
      "Allocates memory",
      "Closes database connections",
      "Creates classes",
    ],
    correctIndex: 0,
  },
  {
    question: "Which of these is a value type?",
    answers: ["int", "string", "object", "dynamic"],
    correctIndex: 0,
  },
  {
    question: "What is the output of: Console.WriteLine($"{2 + 3}")?",
    answers: ["5", "23", "2 + 3", "Error"],
    correctIndex: 0,
  },
  {
    question: "Which access modifier makes a member visible only within its class?",
    answers: ["private", "public", "protected", "internal"],
    correctIndex: 0,
  },
  {
    question: "What is the correct way to declare an interface in C#?",
    answers: ["interface ILogger", "class ILogger", "abstract ILogger", "implements ILogger"],
    correctIndex: 0,
  },
  {
    question: "Which collection preserves insertion order and allows duplicates?",
    answers: ["List<T>", "HashSet<T>", "Dictionary<TKey, TValue>", "Stack<T>"],
    correctIndex: 0,
  },
  {
    question: "What is the purpose of the 'await' keyword?",
    answers: [
      "Pauses execution until a task completes",
      "Creates a new thread",
      "Stops the application",
      "Marks a method as static",
    ],
    correctIndex: 0,
  },
  {
    question: "Which LINQ method filters a sequence based on a predicate?",
    answers: ["Where", "Select", "OrderBy", "GroupBy"],
    correctIndex: 0,
  },
  {
    question: "How do you declare a nullable int?",
    answers: ["int? age", "int age?", "nullable int age", "int age = null?"],
    correctIndex: 0,
  },
  {
    question: "Which statement is used to handle exceptions?",
    answers: ["try/catch", "if/else", "switch", "foreach"],
    correctIndex: 0,
  },
  {
    question: "What does 'var' do in C#?",
    answers: [
      "Infers the type at compile time",
      "Creates a dynamic variable",
      "Always creates a string",
      "Declares a constant",
    ],
    correctIndex: 0,
  },
  {
    question: "Which keyword prevents inheritance?",
    answers: ["sealed", "override", "virtual", "base"],
    correctIndex: 0,
  },
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const timerEl = document.getElementById("timer");
const finalScore = document.getElementById("final-score");
const scoreBar = document.getElementById("score-bar");
const scoreMessage = document.getElementById("score-message");

let currentQuestionIndex = 0;
let score = 0;
let timer = 60;
let timerInterval = null;
let hasAnswered = false;

const messages = [
  {
    min: 0,
    text: "Keep practicing! Review fundamentals like syntax, types, and OOP concepts.",
  },
  {
    min: 6,
    text: "Nice effort! You are on your way—keep exploring C# and .NET APIs.",
  },
  {
    min: 11,
    text: "Excellent! You have a strong grasp of core C# concepts.",
  },
];

const startQuiz = () => {
  startScreen.classList.add("d-none");
  resultScreen.classList.add("d-none");
  quizScreen.classList.remove("d-none");
  currentQuestionIndex = 0;
  score = 0;
  timer = 60;
  hasAnswered = false;
  updateTimer();
  loadQuestion();
  startTimer();
};

const startTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  timerInterval = setInterval(() => {
    timer -= 1;
    updateTimer();
    if (timer <= 0) {
      clearInterval(timerInterval);
      showResults();
    }
  }, 1000);
};

const updateTimer = () => {
  timerEl.textContent = `${timer}s`;
  timerEl.classList.toggle("text-bg-danger", timer <= 15);
};

const loadQuestion = () => {
  const currentQuestion = quizData[currentQuestionIndex];
  questionNumber.textContent = `${currentQuestionIndex + 1}`;
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";
  feedback.textContent = "Choose an answer to continue.";
  nextBtn.disabled = true;
  hasAnswered = false;

  currentQuestion.answers.forEach((answer, index) => {
    const col = document.createElement("div");
    col.className = "col-12";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-light w-100 answer-btn";
    button.textContent = answer;
    button.addEventListener("click", () => handleAnswer(button, index));

    col.appendChild(button);
    answersContainer.appendChild(col);
  });
};

const handleAnswer = (button, selectedIndex) => {
  if (hasAnswered) {
    return;
  }
  hasAnswered = true;
  const currentQuestion = quizData[currentQuestionIndex];
  const isCorrect = selectedIndex === currentQuestion.correctIndex;

  if (isCorrect) {
    score += 1;
    feedback.textContent = "Correct! Great job.";
  } else {
    feedback.textContent = `Not quite. The correct answer is "${
      currentQuestion.answers[currentQuestion.correctIndex]
    }".`;
  }

  const buttons = answersContainer.querySelectorAll("button");
  buttons.forEach((btn, index) => {
    if (index === currentQuestion.correctIndex) {
      btn.classList.add("correct");
    } else if (index === selectedIndex) {
      btn.classList.add("incorrect");
    }
    btn.disabled = true;
  });

  nextBtn.disabled = false;
};

const showResults = () => {
  quizScreen.classList.add("d-none");
  resultScreen.classList.remove("d-none");
  finalScore.textContent = score;
  const percentage = Math.round((score / quizData.length) * 100);
  scoreBar.style.width = `${percentage}%`;
  scoreBar.textContent = `${percentage}%`;

  const message = [...messages]
    .reverse()
    .find((item) => score >= item.min);
  scoreMessage.textContent = message.text;
};

nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex += 1;
    loadQuestion();
  } else {
    clearInterval(timerInterval);
    showResults();
  }
});

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);

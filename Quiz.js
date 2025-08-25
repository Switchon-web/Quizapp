// Quiz Data
const quizData = [
  {
    question: "What is the capital of Nigeria?",
    options: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
    answer: "Abuja"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "Who wrote 'Things Fall Apart'?",
    options: ["Chinua Achebe", "Wole Soyinka", "Ngugi wa Thiong'o", "Buchi Emecheta"],
    answer: "Chinua Achebe"
  }
];

// DOM Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");
const quizContainer = document.getElementById("quiz-container");

// Timer Elements
let timer;
let timeLeft = 15;
const timerEl = document.createElement("div");
quizContainer.prepend(timerEl);

// Quiz State
let currentQuestion = 0;
let score = 0;

// Show Last Score
const lastScore = localStorage.getItem("lastScore");
if (lastScore !== null) {
  const lastScoreEl = document.createElement("div");
  lastScoreEl.textContent = `📌 Last score: ${lastScore}`;
  quizContainer.appendChild(lastScoreEl);
}

// Load Question
function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;
  updateTimerDisplay();
  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft === 0) {
      currentQuestion++;
      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }
  }, 1000);

  const current = quizData[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.addEventListener("click", () => selectOption(option));
    optionsEl.appendChild(li);
  });
}

function updateTimerDisplay() {
  timerEl.textContent = `⏳ Time left: ${timeLeft}s`;
}

// Select Option
function selectOption(selected) {
  clearInterval(timer);
  const correct = quizData[currentQuestion].answer;
  if (selected === correct) score++;
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

// Show Result
function showResult() {
  questionEl.classList.add("hidden");
  optionsEl.classList.add("hidden");
  nextBtn.classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.textContent = `🎉 You scored ${score} out of ${quizData.length}`;
  localStorage.setItem("lastScore", score);
}

// Start Quiz
loadQuestion();
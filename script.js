const questions = [
    {
        question: "What's my biggest weakness?",
        options: [
            "Overthinking",
            "Getting angry",
            "Sleeping 24/7 😂"
        ],
        answer: 0
    },
    {
        question: "What can instantly make me happy?",
        options: [
            "My favourite food",
            "A little attention",
            "A million rupees 😂"
        ],
        answer: 2
    },
    {
        question: "What's my biggest red flag?",
        options: [
            "Trusting too easily",
            "Overthinking",
            "Being secretly a billionaire 😂"
        ],
        answer: 1
    },
    {
        question: "What do I do when I'm upset?",
        options: [
            "Stay quiet",
            "Ignore everyone",
            "Cry 😭"
        ],
        answer: 2
    },
    {
        question: "What's my dream life?",
        options: [
            "Travelling everywhere",
            "A peaceful life with success",
            "Living on the moon 🌙"
        ],
        answer: 2
    },
    {
        question: "What do I prefer the most?",
        options: [
            "Quality time",
            "Long conversations",
            "A lifetime supply of pizza 🍕"
        ],
        answer: 2
    },
    {
        question: "What's something I can never tolerate?",
        options: [
            "Being ignored",
            "Girls who act overly arrogant",
            "Someone stealing my pizza 😂"
        ],
        answer: 1
    },
    {
        question: "What makes me feel special?",
        options: [
            "Surprise gifts",
            "Small thoughtful gestures",
            "Being remembered"
        ],
        answer: 2
    },
    {
        question: "Am I someone who forgives easily?",
        options: [
            "Yes, very easily",
            "It depends on the person",
            "Never ever 😂"
        ],
        answer: 2
    },
    {
        question: "Which word do I use the most these days?",
        options: [
            "Guu khao",
            "Potty aa rhi hai",
            "Batmizz"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("welcomePage").classList.add("hidden");
    document.getElementById("quizPage").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    const questionData = questions[currentQuestion];

    selectedAnswer = null;

    document.getElementById("questionNumber").textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("progressPercent").textContent =
        `${Math.round(((currentQuestion + 1) / questions.length) * 100)}%`;

    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("questionText").textContent =
        questionData.question;

    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";

    questionData.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent = option;

        button.addEventListener("click", () => {
            document.querySelectorAll(".option").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedAnswer = index;

            document.getElementById("nextBtn").disabled = false;
        });

        optionsContainer.appendChild(button);
    });

    const nextBtn = document.getElementById("nextBtn");
    nextBtn.disabled = true;
    nextBtn.textContent =
        currentQuestion === questions.length - 1 ? "Finish ♡" : "Next ♡";
}

function nextQuestion() {
    if (selectedAnswer === null) {
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const quizPage = document.getElementById("quizPage");

    const passed = score >= 8;

    quizPage.innerHTML = `
        <div class="quiz-card result-card">
            <div class="heart-icon">♡</div>

            <p class="small-heading">QUIZ COMPLETED</p>

            <h1>${passed ? "You Know Me So Well! ♡" : "Oops! Not Quite! 💗"}</h1>

            <p class="description">
                ${passed
            ? "Aww! You really know me. That means a lot! ♡"
            : "Looks like you still have a little more to learn about me! 💕"}
            </p>

            <div class="score-display">
                ${score} / ${questions.length}
            </div>

            <p class="description">
                ${passed ? "You passed the love test! 💖" : "Better luck next time! ♡"}
            </p>

            <button class="start-btn" onclick="restartQuiz()">
                Try Again ♡
            </button>

            <p class="bottom-text">Made with love ♡</p>
        </div>
    `;
}

function restartQuiz() {
    const quizPage = document.getElementById("quizPage");

    quizPage.innerHTML = `
        <div class="quiz-card">
            <p class="small-heading">A LITTLE LOVE QUIZ ♡</p>

            <div class="quiz-top">
                <span id="questionNumber">QUESTION 1 / 10</span>
                <span id="progressPercent">10%</span>
            </div>

            <div class="progress-bar">
                <div class="progress-fill" id="progressFill"></div>
            </div>

            <div class="question-icon">♡</div>

            <h2 id="questionText">Question goes here?</h2>

            <div class="options-container" id="optionsContainer"></div>

            <button class="next-btn" id="nextBtn" onclick="nextQuestion()" disabled>
                Next ♡
            </button>

            <p class="bottom-text">Choose carefully! ♡</p>
        </div>
    `;

    currentQuestion = 0;
    score = 0;
    showQuestion();
}
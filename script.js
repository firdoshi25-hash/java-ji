// Quiz Data
const quizData = [
    {
        question: "What is the capital of France?",
        choices: ["Berlin", "Madrid", "Paris", "Rome"],
        correct: "Paris"
    },
    {
        question: "Which language runs in the browser?",
        choices: ["Java", "C", "Python", "JavaScript"],
        correct: "JavaScript"
    },
    {
        question: "Which is not a JavaScript data type?",
        choices: ["Number", "String", "Boolean", "Character"],
        correct: "Character"
    },
    {
        question: "What does CSS stand for?",
        choices: ["Cascading Style Sheets", "Colorful Style Sheets", "Creative Style System", "Computer Style Sheets"],
        correct: "Cascading Style Sheets"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        choices: ["//", "/* */", "#", "<!-- -->"],
        correct: "//"
    },
    {
        question: "what is DOM stand for?",
        choices: ["Document Object Model", "Data Object Method", "Digital Output Mode", "Document Oriented Method"],
        correct: "Document Object Model"
    },
    {
        question: "which of the follownig is an array method?",
        choices: ["push()", "pop()", "shift()", "all of the above"],
        correct: "all of the above"
    },
    {
        question: "which company developed javascript?",
        choices: ["Netscape", "microsoft", "Google", "Apple"],
        correct: "netscape"
    },
    {
        question: "which of the following is not a programming language?",
        choices: ["HTML", "Python", "java", "C++"],
        correct: "HTML"
    },
    {
        question: "what does API stand for?",
        choices: ["Application programming interface", "Applied programming interface", "Advanced programming interface", "none of the above"],
        correct: "Application programming interface"
    }
];

let currentQuestion = 0;
let score = 0;

// Start Quiz
function startQuiz() {
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= quizData.length) {
        endQuiz();
        return;
    }

    const questionObj = quizData[currentQuestion];
    document.getElementById('question').innerText = questionObj.question;

    const choicesDiv = document.getElementById('choices');
    choicesDiv.innerHTML = '';

    questionObj.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice;
        button.addEventListener('click', () => checkAnswer(choice));
        choicesDiv.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].correct) {
        score++;
    }
    currentQuestion++;
    showQuestion();
}

function endQuiz() {
    // Redirect to results page with score
    window.location.href = `result.html?score=${score}&total=${quizData.length}`;
}

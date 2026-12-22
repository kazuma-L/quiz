const questions = [
    { question: "What is the capital of France?", answers: ["paris"] },
    { question: "What is 2+2?", answers: ["4"] },
    { question: "What is the capital city of Japan?", answers: ["tokyo"] },
    { question: "What is the capital city of China?", answers: ["beijing"] },
    { question: "What is 3+4?", answers: ["7"] },
    { question: "What is 2+4?", answers: ["6"] }
];

let questionNum = 0;
let MaxTries = 0;
let score = 0;
let missedQuestions = [];

const question = document.getElementById("questions");
const input = document.getElementById("input");
const submit = document.getElementById("submit");
const feedback = document.getElementById("feedback");
const scoreDisplay = document.getElementById("score");
const resultArea = document.getElementById("resultArea");
const missedList = document.getElementById("missedList");
const playAgain = document.getElementById("playAgain");
function startGame() {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    };
    input.disabled = false;
    submit.disabled = false;
    missedQuestions = [];
    questionNum = 0;
    MaxTries = 0;
    score = 0;
    question.textContent = questions[questionNum].question;
    input.value = "";
    input.focus();
    feedback.textContent = "";
    missedList.innerHTML = "";
    scoreDisplay.textContent = "";
    resultArea.hidden = true;
};
startGame();
submit.addEventListener("click", function () {

    const response = input.value.trim().toLowerCase();

    if (response === "") {
        feedback.textContent = "Please enter an answer.";
        return;
    }
    if (questions[questionNum].answers.includes(response)) {
        feedback.textContent = "Correct!";
        questionNum += 1;
        score += 1;
        MaxTries = 0;
    }
    else {
        MaxTries += 1;
        if (MaxTries >= 3) {
            missedQuestions.push(questions[questionNum].question);
            feedback.textContent = "The correct answer is: " + questions[questionNum].answers[0];
            questionNum += 1;
            MaxTries = 0;
        }
        else {
            feedback.textContent = "Incorrect. You have " + (3 - MaxTries) + " tries left.";
        }
    }
    input.value = "";
    if (questionNum >= questions.length) {
        question.textContent = "Quiz complete!";
        scoreDisplay.textContent = "Your score is: " + score + " out of " + questions.length;
        for (const missed of missedQuestions) {
            const missedItem = document.createElement("li");
            missedItem.textContent = missed;
            missedList.appendChild(missedItem);
        }
        resultArea.hidden = false;
        input.disabled = true;
        submit.disabled = true;
    } else {
        question.textContent = questions[questionNum].question;
    }
});
playAgain.addEventListener("click", function () {
    startGame();
});
const questions = [
    { question: "What is the capital of France?", answers: ["paris"] }, 
    { question: "What is 2+2?", answers: ["4"]}, 
    {question: "What is the capital city of Japan?", answers: ["tokyo"]}
];

let questionNum = 0;
let MaxTries = 0;

const question = document.getElementById("questions");
const input = document.getElementById("input");
const submit = document.getElementById("submit");
const feedback = document.getElementById("feedback");

question.textContent = questions[questionNum].question;
submit.addEventListener("click", function() {

    const response = input.value.trim().toLowerCase();

    if (response === ""){
        feedback.textContent = "Please enter an answer.";
        return;
    }
    if (questions[questionNum].answers.includes(response)) {
        feedback.textContent = "Correct!";
        questionNum += 1;
        MaxTries = 0;
    }
    else {
        MaxTries += 1;
        if (MaxTries >= 3) {
            feedback.textContent = "The correct answer is: " + questions[questionNum].answers[0];
            questionNum += 1;
            MaxTries = 0;
        }
        else {
            feedback.textContent = "Incorrect. You have " + (3- MaxTries) + " tries left.";
        }}
            input.value = "";
    if (questionNum >= questions.length) {
        question.textContent = "Quiz complete!";
        feedback.textContent = "You have completed the quiz.";
        input.disabled = true;
        submit.disabled = true;
    } else {
        question.textContent = questions[questionNum].question;
    }
});

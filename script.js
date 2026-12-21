const questions = [
    { question: "What is the capital of France?", answers: ["paris"] }, 
    { question: "What is 2+2?", answers: ["4"]}, 
    {question: "What is the capital city of Japan?", answers: ["tokyo"]}
];
const question = document.getElementById("questions");
question.textContent = questions[0].question;
console.log(questions.length);
const input = document.getElementById("input");
const submit = document.getElementById("submit");
const feedback = document.getElementById("feedback");
submit.addEventListener("click", function() {
    const response = input.value.trim().toLowerCase();
    if (questions[0].answers.includes(response)) {
        feedback.textContent = "Correct!";
    } else {
        feedback.textContent = "Incorrect. The correct answer is: " + questions[0].answers[0];
    }
});
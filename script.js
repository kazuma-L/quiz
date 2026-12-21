const questions = [
    { question: "What is the capital of France?", answers: ["paris"] }, 
    { question: "What is 2+2?", answers: ["4"]}, 
    {question: "What is the capital city of Japan?", answers: ["tokyo"]}
];
const question = document.getElementById("questions");
question.textContent = questions[0].question;
console.log(questions.length);
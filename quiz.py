questions = []
with open("question/question.txt") as file:
    for line in file:
        question,answers = line.strip().split("|")
        questions.append({"question": question, "answers": answers.split(",")})
print(questions)
print(len(questions))
print(questions[0]["question"], questions[0]["answers"])



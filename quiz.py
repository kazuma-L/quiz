import random
questions = []
with open("question/question.txt") as file:
    for line in file:
        question,answers = line.strip().split("|")
        questions.append({"question": question, "answers": answers.split(",")})
def questioning():
    tries = 0
    q= random.randrange(len(questions))
    response = input(questions[q]["question"])
    while tries < 3:
        if response == questions[q]["answers"]:
            print("Well done! You got it right.")
            break
        else:
            print("Incorrect! try again.")
            tries += 1
            response = input(questions[q]["question"])
questioning()


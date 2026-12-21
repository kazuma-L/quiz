import random
MAX_TRIES =3
missed=[]
score = 0
questions = []
with open("question/question.txt") as file:
    for line in file:
        if not line.strip():
            continue
        if "|" not in line:
            print('Invalid line format: "' + line.strip() + '", please use "|" to separate question and answers.')
            continue
        question,answers = line.strip().split("|")
        question, answers = question.strip(), answers.strip().lower()
        questions.append({"question": question, "answers": answers.split(",")})
def questioning(item):
    tries = 0
    while tries < MAX_TRIES:
        response= input(item["question"]+ "  ")
        response = response.strip().lower()
        if response in item["answers"]:
            print("Well done! You got it right.")
            return True
        print("Incorrect! try again.")
        tries += 1
    print("The answer is: ", item["answers"][0])
    return False
def playing():
    global score, missed
    score = 0
    random.shuffle(questions)
    missed = []
    for x in questions:
        if questioning(x):
            score += 1
        else:
            missed.append(x)
    print("Your score is: ", score, " out of ", len(questions))
    if missed:
        missed_questions = input("See the questions you missed? (y/n):").strip().lower()
        if missed_questions in ["y", "yes"]:
            for m in missed:
                print("Question: ", m["question"], "   Answer: ", m["answers"][0])
    else:
        print("Well done! You got all them correct!")
while True:
    playing()
    again = input("Do you want to play again? (y/n):").strip().lower()
    if again not in ["y", "yes"]:
        print("Thanks for playing!")
        break
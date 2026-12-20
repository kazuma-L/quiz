import random
MAX_TRIES =3
score = 0
questions = []
with open("question/question.txt") as file:
    for line in file:
        if not line.strip():
            continue
        if "|" not in line:
            print("Invalid line format: ", line, ", please use '|' to separate question and answers.")
            continue
        question,answers = line.strip().split("|")
        question, answers = question.strip(), answers.strip().lower()
        questions.append({"question": question, "answers": answers.split(",")})
random.shuffle(questions)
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
for x in questions:
    if questioning(x):
        score += 1
print("Your score is: ", score, " out of ", len(questions))
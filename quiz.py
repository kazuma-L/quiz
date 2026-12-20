with open("question/question.txt") as file:
    for line in file:
        question,answers = line.strip().split("|")
        print(question,answers)


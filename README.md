# Quiz Game

A simple tool that lets you study and test your knowledge using questions from a text file.

There are two versions: one for the terminal (Python) and one for the browser (JavaScript).

## Demo

Try the demo version here: **(https://kazuma-l.github.io/quiz/)**

## Features

- Randomly shuffled questions
- Multiple accepted answers
- Case-insensitive answer checking
- 3 attempts for each question
- Score tracking
- Review missed questions
- Play again option

## How to Run

### Python Version

1. Install Python 3.
2. Download this project.
3. Open a terminal in the project folder.
4. Type: python quiz.py

### JavaScript Version

1. Open the demo link above, or

2. Open the project folder in VS Code.

3. Run \python -m http.server` in the project folder.`

4. Open **http://localhost:8000** in your browser.

Note: The web version cannot be opened by double-clicking index.html, because the browser blocks loading local files using fetch().

## Question File Format

Questions and answers are stored in `question/question.txt`.

- Use `|` to separate the question from the answers.
- Use commas to separate multiple accepted answers.

Example:

    What is the capital city of France?|Paris
    What is the capital city of United States?|Washington D.C.,Washington dc,Washington

## Project Structure

Quiz
|---'question'

|       |---'question.txt' (the file used for both versions)

|---'README.md'

|---'index.html' (the page of the web version)

|---'quiz.py' (the terminal version)

|---'script.js' (the logic of the web version)

|---'style.css'
const prompt = require("prompt-sync")();

let quiz = {
    score: 0,

    questions: [
        {
            question: "Capital of France?",
            options: ["1. Paris", "2. Rome", "3. Berlin", "4. Madrid"],
            answer: 1
        },
        {
            question: "Which language runs in the browser?",
            options: ["1. Python", "2. Java", "3. JavaScript", "4. C++"],
            answer: 3
        },
        {
            question: "What is 2 + 2?",
            options: ["1. 3", "2. 4", "3. 5", "4. 6"],
            answer: 2
        }
    ],

    startQuiz() {
        this.questions.forEach((q) => {
            console.log(q.question);
            q.options.forEach(opt => console.log(opt));

            let userAnswer = Number(prompt("Your answer: "));

            if (userAnswer === q.answer) {
                this.score++;
            }
        });

        console.log(`Quiz Finished. Your Score: ${this.score} / ${this.questions.length}`);
    }
};

quiz.startQuiz();

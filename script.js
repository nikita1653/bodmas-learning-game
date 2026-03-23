let questions = [
    [
        {
            expression: "8 + 2 * 3",
            correct: "*",
            explanation: "Multiplication comes before Addition.",
            next: "8 + 6"
        },
        {
            expression: "8 + 6",
            correct: "+",
            explanation: "Now addition.",
            next: "14"
        }
    ],
    [
        {
            expression: "10 - 4 / 2",
            correct: "/",
            explanation: "Division comes before subtraction.",
            next: "10 - 2"
        },
        {
            expression: "10 - 2",
            correct: "-",
            explanation: "Now subtraction.",
            next: "8"
        }
    ],
    [
        {
            expression: "6 * 2 + 3",
            correct: "*",
            explanation: "Multiplication first.",
            next: "12 + 3"
        },
        {
            expression: "12 + 3",
            correct: "+",
            explanation: "Now addition.",
            next: "15"
        }
    ]
];

let currentQuestion = 0;
let currentStep = 0;
let score = 0;

function loadQuestion() {
    let step = questions[currentQuestion][currentStep];

    document.getElementById("question").innerText = step.expression;
    document.getElementById("result").innerText = "";

    document.getElementById("progress").innerText =
        "Question " + (currentQuestion + 1) + " of " + questions.length;
}

function checkAnswer(choice) {
    let step = questions[currentQuestion][currentStep];
    let result = document.getElementById("result");

    if (choice === step.correct) {
        result.style.color = "green";
        result.innerHTML = "✅ <b>" + step.explanation + "</b>";

        setTimeout(() => {
            currentStep++;

            if (currentStep < questions[currentQuestion].length) {
                loadQuestion();
            } else {
                score++;
                currentQuestion++;
                currentStep = 0;

                if (currentQuestion < questions.length) {
                    loadQuestion();
                } else {
                    document.getElementById("question").innerText =
                        "🎉 Game Over! Score: " + score + "/" + questions.length;

                    document.getElementById("result").innerText = "Great job!";

                    // Disable buttons
                    let buttons = document.querySelectorAll(".buttons button");
                    buttons.forEach(btn => btn.disabled = true);
                }
            }
        }, 1200);

    } else {
        result.style.color = "red";
        result.innerText = "❌ Wrong! Try again.";
    }
}

function restartGame() {
    currentQuestion = 0;
    currentStep = 0;
    score = 0;

    let buttons = document.querySelectorAll(".buttons button");
    buttons.forEach(btn => btn.disabled = false);

    loadQuestion();
}

window.onload = loadQuestion;
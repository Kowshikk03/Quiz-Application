const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      {text: "Home Tool Markup Language", correct: false},
      {text: "Hyperlinks and Text Markup Language", correct: false},
      {text: "Hyperlinking Text Marking Language", correct: false},
      {text: "Hyper Text Markup Language", correct: true}
    ]
  },
   {
    question: "Which attribute specifies the alternative text for an image?",
    answers: [
      {text: "title", correct: false},
      {text: "alt", correct: true},
      {text: "src", correct: false},
      {text: "href", correct: false}
    ]
  },
   {
    question: "Which attribute is used to open a link in a new tab?",
    answers: [
      {text: "href='_blank'", correct: false},
      {text: "newtab='true'", correct: false},
      {text: "target='_blank'", correct: true},
      {text: "tab='new'", correct: false}
    ]
  },
  {
    question: "Which attribute is used to specify an image source in HTML?",
    answers: [
      {text: "src", correct: true},
      {text: "href", correct: false},
      {text: "link", correct: false},
      {text: "source", correct: false}
    ]
  },
  {
    question: "Which CSS property controls the text size?",
    answers: [
      {text: "text-style", correct: false},
      {text: "text-size", correct: false},
      {text: "font-style", correct: false},
      {text: "font-size", correct: true},
    ]
  },
  {
    question: "How do you select an element with id 'header' in CSS?",
    answers: [
      {text: ".header", correct: false},
      {text: "*header", correct: false},
      {text: "#header", correct: true},
      {text: "header", correct: false}
    ]
  },
  {
    question: "Which CSS property is used to change the background color?",
    answers: [
      {text: "color", correct: false},
      {text: "background-color", correct: true},
      {text: "bgcolor", correct: false},
      {text: "background-style", correct: false}
    ]
  },
  {
    question: "How do you make a list not display bullets in CSS?",
    answers: [
      {text: "list-style-type: none;", correct: true},
      {text: "list: no-bullets;", correct: false},
      {text: "bullet: none;", correct: false},
      {text: "list-style: hide;", correct: false}
    ]
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      {text: "//", correct: false},
      {text: "/* */", correct: false},
      {text: "#", correct: false},
      {text: "Both 1st and 2nd", correct: true}
    ]
  },
  {
    question: "How do you declare a variable in JavaScript?",
    answers: [
      {text: "variable myVar;", correct: false},
      {text: "var myVar;", correct: true},
      {text: "v myVar;", correct: false},
      {text: "declare myVar;", correct: false}
    ]
  },
  {
    question: "Which method converts JSON text to a JavaScript object?",
    answers: [
      {text: "JSON.parse()", correct: true},
      {text: "JSON.stringify()", correct: false},
      {text: "JSON.convert()", correct: false},
      {text: "JSON.toObject()", correct: false}
    ]
  },
  {
    question: "How do you write a function in JavaScript?",
    answers: [
      {text: "def myFunc() {}", correct: false},
      {text: "fun myFunc() {}", correct: false},
      {text: "function: myFunc() {}", correct: false},
      {text: "function myFunc() {}", correct: true}
    ]
  },
  {
    question: "Which symbol is used to start a comment in Python?",
    answers: [
      {text: "//", correct: false},
      {text: "#", correct: true},
      {text: "/*", correct: false},
      {text: "--", correct: false}
    ]
  },
  {
    question: "How do you declare a variable with value 5 in Python?",
    answers: [
      {text: "var x = 5", correct: false},
      {text: "int x = 5", correct: false},
      {text: "x := 5", correct: false},
      {text: "x = 5", correct: true}
    ]
  },
   {
    question: "Which of the following is the correct syntax to output 'Hello World' in Python?",
    answers: [
      {text: "print('Hello World')", correct: true},
      {text: "echo 'Hello World'", correct: false},
      {text: "console.log('Hello World')", correct: false},
      {text: "printf('Hello World')", correct: false}
    ]
  },
  {
    question: "Which keyword is used for function definition in Python?",
    answers: [
      {text: "function", correct: false},
      {text: "func", correct: false},
      {text: "def", correct: true},
      {text: "define", correct: false}
    ]
  },
  {
    question: "How do you create a list in Python?",
    answers: [
      {text: "{1, 2, 3}", correct: false},
      {text: "[1, 2, 3]", correct: true},
      {text: "(1, 2, 3)", correct: false},
      {text: "<1, 2, 3>", correct: false}
    ]
  },
   {
    question: "What is React?",
    answers: [
      {text: "A database management system", correct: false},
      {text: "A CSS framework", correct: false},
      {text: "A backend programming language", correct: false},
      {text: "A JavaScript library for building user interfaces", correct: true}
    ]
  },
   {
    question: "Which method is used to create a React component?",
    answers: [
      {text: "function or class", correct: true},
      {text: "createComponent()", correct: false},
      {text: "new Component()", correct: false},
      {text: "initComponent()", correct: false}
    ]
  },
   {
    question: "What does JSX stand for?",
    answers: [
      {text: "Java Syntax Extension", correct: false},
      {text: "JavaScript and XHTML", correct: false},
      {text: "JavaScript XML", correct: true},
      {text: "JavaScript Syntax Extension", correct: false}
    ]
  }
]

const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-btn")

let currentQuestionIndex = 0
let score = 0

function startQuiz () {
    currentQuestionIndex = 0
    score = 0
    nextButton.innerHTML = "Next"
    showQuestion()
}

function showQuestion () {
    resetState()
    let currentQuestion = questions[currentQuestionIndex]
    let questionNo = currentQuestionIndex + 1
    questionElement.innerHTML = questionNo + "." + currentQuestion.question

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button")
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerButtons .appendChild(button)
        if (answer.correct) {
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
    })
}

function resetState () {
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if (isCorrect) {
        selectedBtn.classList.add("correct")
        score++
    } else {
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextButton.style.display = "block"
}

function showScore(){
    resetState()
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"
}

function handleNextButton() {
    currentQuestionIndex++
    if (currentQuestionIndex < questions.length){
        showQuestion()
    } else {
        showScore()
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length){
        handleNextButton()
    } else {
        startQuiz()
    }
})

startQuiz()
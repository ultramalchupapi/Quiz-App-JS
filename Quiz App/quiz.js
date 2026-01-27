const questions = [{
    question: `What is lesego's middle name`,
    answers: [
        {text: `Simone` ,correct: false},
        {text: `Jairus Junior` ,correct: true},
        {text: 'Dimpho Isaac' ,correct: false},
        {text:'Dineo', correct:false}
    ]
},{
    question: `What is 3 + 7`,
    answers: [
        {text: `37` ,correct: false},
        {text: '3' ,correct: false},
        {text:'7', correct:false},
        {text: `10` ,correct: true},
    ]
},{
    question: `What brand does the cla45s belong to?`,
    answers: [
        {text: `BMW` ,correct: false},
        {text: `Mercedes Benz AMG` ,correct: true},
        {text: 'Audi' ,correct: false},
        {text:'Mercedes Benz', correct:false}
    ]
},{
    question: `What brand does the 320i belong`,
    answers: [
        {text: `Mercedes Benz AMG` ,correct: false},
        {text: 'Mercedes Benz' ,correct: false},
        {text:'Audi', correct:false},
        {text: `BMW` ,correct: true},
    ]
},{
    question: `Name a city in Gauteng`,
    answers: [
        {text: `Paris` ,correct: false},
        {text: `Polokwane`, correct: false},
        {text: 'Hammanskraal' ,correct: true},
        {text:'Cape Town', correct:false}
    ]
},]

const startScreen = document.querySelector('.start-screen');
const startBtn = document.querySelector('.start-btn');
const quizScreen = document.querySelector('.quiz-screen');
const currentQuestion = document.querySelector('.current-question');
const totalQuestions = document.querySelectorAll('.total-questions');
const questionsContainer = document.querySelector('.questions-container');
const questionText = document.querySelector('.question-text')
const score = document.querySelector('.score');
const nextButton = document.querySelector('.next-btn');
const progressBar = document.querySelector('.progress-bar');
const resultsScreen = document.querySelector('.result-screen');
const restartButton = document.querySelector('.restart-btn');
const scorePoints = document.querySelector('.score-points');
let questionIndex = 0;
let points = 0;

startBtn.addEventListener('click', startQuiz);

function startQuiz(){
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    questionCount();
    generateQuestions();
    
}

function questionCount(){
    
    currentQuestion.textContent = questionIndex + 1;
    totalQuestions.forEach((e) => {
        e.textContent = questions.length;
    })
    score.textContent = points;
}

function generateQuestions(){
    questionCount();
    nextButton.style.display = 'none';
    questionsContainer.innerHTML = '';
    questionText.textContent = questions[questionIndex].question;
    
    questions[questionIndex].answers.forEach((answer) => {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        button.textContent = answer.text;
        button.dataset.correct = answer.correct;
        questionsContainer.appendChild(button);
        button.addEventListener('click', answerPick);
    })
    
    
}

function answerPick(e){
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct == 'true';
    btns = questionsContainer.querySelectorAll('button');
    ;

        if(isCorrect){
            points++;
            score.textContent = points;
            selectedButton.classList.add('correct');
        }else{
            selectedButton.classList.add('incorrect');
            btns.forEach(btn => {
                if(btn.dataset.correct === 'true'){
                    btn.classList.add('correct');
                }
            })
        }

        btns.forEach((e) => {
            e.disabled = true;
            e.style.pointerEvents = 'none';
        })
        progressBar.style.width = ((questionIndex+ 1)/questions.length * 100)+ '%';
        nextButton.style.display = 'block';
        nextButton.addEventListener('click', nextQuestion);

}

function nextQuestion(){
    
    if(questionIndex < questions.length - 1){
        questionIndex++;
        generateQuestions();
    }else{
        quizScreen.classList.remove('active')
        resultsScreen.classList.add('active');

       scorePoints.textContent = points;
    }

    restartButton.addEventListener('click', ()=>{ 
        points = 0;
        questionIndex = 0;
        progressBar.style.width = 0 + '%';
        nextButton.style.display = 'none';
        
        resultsScreen.classList.remove('active');
        startScreen.classList.add('active');
    })
        
};
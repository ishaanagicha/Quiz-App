let startBtn =  document.querySelector('.startBtn');
let infoBox = document.querySelector('.infoBox');
let exitBtn = document.querySelector('.exitBtn');
let continueBtn = document.querySelector('.continueBtn');
let quizBox = document.querySelector('.quiz-box');
let currentQuestion = 0;
let time = 15;
let userScore = 0;
let timeLeft= document.querySelector('.time-line-title');
let progressBar = document.querySelector('.progress-bar');
let replayQuiz = document.querySelector('.replay-quiz');
let quitQuiz = document.querySelector('.quit-quiz');
let resultBox = document.querySelector('.result-box');
let timeline = document.querySelector('.timeline');
let questionText = document.querySelector('.questionText');
let options = document.querySelectorAll('.options');
let nextButton = document.querySelector('.next-button');
let timerInterval;
let progressInterval;
let scoreText = document.querySelector('.score-text');
const tickIcon = "<div><i class='fa-solid fa-check'></i></div>"
const crossIcon = "<div><i class='fa-solid fa-xmark'></i></div>"
let currentQuestionIndicator = document.querySelector('.currentQuestionIndicator');

startBtn.addEventListener('click', ()=>{
    infoBox.classList.add('activeInfo');
});
exitBtn.addEventListener('click', ()=>{
    infoBox.classList.remove('activeInfo');
});
continueBtn.addEventListener('click', ()=>{
    quizBox.classList.add('activeQuiz');
    infoBox.classList.remove('activeInfo');
    showQuestions(currentQuestion);
    handleTiming(time);
    handleProgressBar();
    timeLeft.innerText = "Time Left";
});

nextButton.addEventListener('click', ()=>{
    if(currentQuestion < questions.length - 1){
        currentQuestion++;
        showQuestions(currentQuestion);
        handleTiming(time);
        handleProgressBar();
        nextButton.classList.remove('active');
        timeLeft.innerText = "Time Left";
    }else{
        //you reached the end of the quiz
        quizBox.classList.remove('activeQuiz');
        resultBox.classList.add('activeResult');
        const scoreText = resultBox.querySelector('.score-text');
        handleShowResults();
    }
});

quitQuiz.addEventListener('click', ()=>{
    resultBox.classList.remove('activeResult');
    window.location.reload();
});

replayQuiz.addEventListener('click', ()=>{
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    userScore = 0;
    currentQuestion = 0;
    resultBox.classList.remove('activeResult');
    quizBox.classList.add('activeQuiz');
    showQuestions(currentQuestion);
    handleTiming(time);
    handleProgressBar();
    nextButton.classList.remove('active');
    timeLeft.innerText = "Time Left";
});

const showQuestions = (index) => {
    questionText.innerText = questions[index].numb + ". " + questions[index].question;
    for (let i = 0 ; i < options.length; i++) {
        options[i].innerText = questions[index].options[i];
        options[i].classList.remove('correct', 'incorrect', 'disabled');
        if(index == 0){options[i]?.addEventListener('click', optionClickHandler)}
    }
    currentQuestionIndicator.innerText = index + 1;
};

const handleTiming = (time) => {
    timeline.innerText = time;
    let timeValue = time;
    timerInterval = setInterval(() => {
        timeValue--;
        timeline.innerText = timeValue;
        if(timeValue < 10){
            timeValue = "0" + timeValue;
            timeline.innerText = timeValue;
        }
        if(timeValue == "00"){
            clearInterval(timerInterval);
            nextButton.classList.add('active');
            const correctAnswer = questions[currentQuestion].answer;
            for (let i = 0 ; i < options.length; i++) {
                if(options[i].innerText == correctAnswer){
                    options[i].classList.add('correct');
                    options[i].insertAdjacentHTML('beforeend', tickIcon);
                    timeLeft.innerText = "Time Off";
                }
            }

        }
    }, 1000);
}

const handleProgressBar = () => {
  let currentPercent = 0;
  const progressBar = document.querySelector(".progress-bar"); // example selector
  const duration = 15000; // 15 seconds
  const intervalTime = 100; // update every 0.1 second
  const increment = 100 / (duration / intervalTime); // how much % to add each tick

  progressInterval = setInterval(() => {
    currentPercent += increment;
    if (currentPercent >= 100) {
      currentPercent = 100;
      clearInterval(progressInterval);
    }
    progressBar.style.width = currentPercent + "%";
  }, intervalTime);
};

const optionClickHandler = (e) => {
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    nextButton.classList.add('active');
    const userAnswer = e.target.innerText;
    const correctAnswer = questions[currentQuestion].answer;

    if(userAnswer == correctAnswer){
        userScore++;
        e.target.classList.add('correct');
        e.target.insertAdjacentHTML('beforeend', tickIcon);
    }else{
        e.target.classList.add('incorrect');
        e.target.insertAdjacentHTML('beforeend', crossIcon);
        for(let i = 0; i < options.length; i++){
            if(options[i].innerText == correctAnswer){
                options[i].classList.add('correct');
                options[i].insertAdjacentHTML('beforeend', tickIcon);
            }
    }
    }
    for (let i = 0 ; i < options.length; i++) {
        options[i].classList.add('disabled');

    }
}

const handleShowResults = () => {
	scoreText.innerHTML = `<span>and nice 😎, You got <span>${userScore}</span> out of <span>${questions?.length}</span></span>`;
};


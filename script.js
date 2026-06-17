// Stores current question index
let currentQuestion = 0;

// Stores user's score
let score = 0;

// Store questions for selected category
let selectedQuestions = [];

// Store user's selected answers
let userAnswers = [];

// Prevents user from selecting multiple answers
let answered = false;

// Timer starts from 30 seconds
let timeLeft = 30;

// Variable to store timer function
let timer;


// -------- Getting HTML elements --------

// Start button
const startBtn = document.getElementById("startBtn");

// Next button
const nextBtn = document.getElementById("nextBtn");

// Screens
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

// Question and options area
const question = document.getElementById("question");
const options = document.getElementById("options");

// Final score display
const scoreText = document.getElementById("scoreText");
const highScoreText = document.getElementById("highScore");

const themeBtn =document.getElementById("themeBtn");

const leaderboard =document.getElementById("leaderboard");

const correctSound =
document.getElementById("correctSound");

const wrongSound =
document.getElementById("wrongSound");

const finishSound =
document.getElementById("finishSound");

const certificateBtn =
document.getElementById("certificateBtn");

const certificate =
document.getElementById("certificate");

const userName =
document.getElementById("userName");

certificateBtn.addEventListener(
"click",
showCertificate
);





// Read saved streak
let streak =
localStorage.getItem(
"streak"
) || 0;


// Show streak
streakText.innerText =
"🔥 Streak : " + streak;

const badgeBox =
document.getElementById("badgeBox") || {
innerHTML:""
};


// Read saved high score from browser
let highScore =
localStorage.getItem("highScore") || 0;


// Show high score on screen
highScoreText.innerText =
"High Score : " + highScore;
// Progress bar
const progressBar = document.getElementById("progressBar");

// Timer display
const timerDisplay = document.getElementById("timer");

const restartBtn =document.getElementById("restartBtn");

nextBtn.addEventListener("click",nextQuestion);

restartBtn.addEventListener(
"click",
restartQuiz
);

function restartQuiz(){


// Reset values
currentQuestion = 0;
score = 0;
answered = false;

// Reset stored answers
userAnswers = [];

// Hide result page
resultScreen.classList.add("hidden");

// Show start page
startScreen.classList.remove("hidden");

}


// When user clicks Start Quiz button,
// run startQuiz function
startBtn.addEventListener("click", startQuiz);

themeBtn.addEventListener(
"click",
function(){

document.body.classList.toggle("dark");

}
);


// -------- Start quiz --------


function startQuiz(){

// Hide start screen
startScreen.classList.add("hidden");

// Show quiz screen
quizScreen.classList.remove("hidden");

// Get category
let category =
document.getElementById("category").value;

// Get difficulty
let difficulty =
document.getElementById("difficulty").value;


// Get questions of selected category
selectedQuestions =
questions[category].filter(q=>

q.difficulty===difficulty

);


// If no matching questions exist
if(selectedQuestions.length===0){

alert(
"No questions available"
);

return;

}


// Reset values
currentQuestion=0;

score=0;

answered=false;


// Load first question
loadQuestion();

}


// -------- Load question --------

function loadQuestion(){

// User has not answered yet
answered = false;

// Stop previous timer
clearInterval(timer);

// Reset timer to 30 sec
timeLeft = 30;

// Start timer
startTimer();



// Get current question object
let q = selectedQuestions[currentQuestion];

// Display question text
question.innerText = q.question;

// Clear previous options
options.innerHTML = "";

// Show question count
document.getElementById("questionCount").innerText =
`Question ${currentQuestion+1}/${selectedQuestions.length}`;


// Create buttons for each option
q.options.forEach(option=>{

let button=document.createElement("button");

// Set button text
button.innerText=option;

// Add CSS class
button.classList.add("option");

// When button clicked
button.addEventListener(
"click",
()=>checkAnswer(button,option)
);

// Add button to page
options.appendChild(button);

});


// Update progress bar width
progressBar.style.width =
((currentQuestion+1)/selectedQuestions.length)*100+"%";

}



// -------- Check answer --------

function checkAnswer(button,selected){

// Stop if already answered
if(answered) return;

answered=true;


// Select all option buttons
const allOptions =
document.querySelectorAll(".option");


// Loop through options
allOptions.forEach(btn=>{

// Disable buttons after selection
btn.disabled=true;


// Highlight correct answer
if(
btn.innerText===
selectedQuestions[currentQuestion].answer
){
btn.style.background="green";
}

});


// Save selected answer
userAnswers[currentQuestion] = selected;

// Increase score if answer is correct
if(
selected===
selectedQuestions[currentQuestion].answer
){

score++;

correctSound.currentTime = 0;
correctSound.play();

}


else{

// Highlight wrong answer
button.style.background="red";

wrongSound.currentTime = 0;
wrongSound.play();

}

}



// -------- Start timer --------

function startTimer(){

timer=setInterval(()=>{

// Reduce time by 1 every second
timeLeft--;

// Display timer
timerDisplay.innerText =
timeLeft+"s";

if(timeLeft<=10){

timerDisplay.classList.add(
"warning"
);

}
else{

timerDisplay.classList.remove(
"warning"
);

}


// If timer ends
if(timeLeft<=0){

clearInterval(timer);

// Move to next question
nextQuestion();

}

},1000);

}



// -------- Next question --------

function nextQuestion(){

// Stop timer
clearInterval(timer);

// Move to next question
currentQuestion++;


// Check if more questions exist
if(currentQuestion < selectedQuestions.length){

loadQuestion();

}
else{

// Show final result
showResult();

}

// Get previous scores
let scores =
JSON.parse(
localStorage.getItem("scores")
) || [];

// Add current score
scores.push(score);

// Sort high to low
scores.sort((a,b)=>b-a);

// Keep top 5
scores=scores.slice(0,5);

// Save scores
localStorage.setItem(
"scores",
JSON.stringify(scores)
);


// Show leaderboard
leaderboard.innerHTML="";

scores.forEach((score,index)=>{

leaderboard.innerHTML +=

`<div class="leader-item">

${index+1}. Score : ${score}

</div>`;

});


}




// -------- Final result --------

function showResult(){

finishSound.currentTime = 0;
finishSound.play();

// Hide quiz screen
quizScreen.classList.add("hidden");

// Show result screen
resultScreen.classList.remove("hidden");

// Calculate percentage
let percentage =
(score / selectedQuestions.length) * 100;

badgeBox.innerHTML="";

if(percentage >= 50){

badgeBox.innerHTML +=
"🏅 Beginner <br>";

}

if(percentage >= 80){

badgeBox.innerHTML +=
"🥈 Quiz Expert <br>";

}

if(percentage == 100){

badgeBox.innerHTML +=
"👑 Quiz Master <br>";

}

if(streak >= 5){

badgeBox.innerHTML +=
"🔥 Streak King";

}

let message = "";

if(percentage >= 80){

message = "Excellent";

}
else if(percentage >= 50){

message = "Good Job";

}
else{

message = "Needs Practice";

badgeBox.innerHTML="";

if(percentage>=50){

badgeBox.innerHTML +=
"🏅 Beginner ";
}

if(percentage>=80){

badgeBox.innerHTML +=
"🥈 Quiz Expert ";
}

if(percentage==100){

badgeBox.innerHTML +=
"👑 Quiz Master ";
}

if(streak>=5){

badgeBox.innerHTML +=
"🔥 Streak King";
}





}

// Increase streak if score >=50%

if(percentage >= 50){

streak++;

localStorage.setItem(
"streak",
streak
);

}
else{

streak = 0;

localStorage.setItem(
"streak",
0
);

}


// Update display
streakText.innerText =
"🔥 Streak : " + streak;

// Save high score
if(score > highScore){

highScore = score;

localStorage.setItem(
"highScore",
highScore
);

}

// Display score and result
scoreText.innerHTML = `

Score : ${score}/${selectedQuestions.length}

<br><br>

${percentage}%

<br><br>

${message}
`;
}

function showCertificate(){

// Show certificate box
certificate.classList.remove(
"hidden"
);

let percentage =
(
score/
selectedQuestions.length
*100
).toFixed(1);

let today =
new Date().toLocaleDateString();

// If name field empty use Student
let name =
userName.value || "Student";

certificate.innerHTML = `

<h2>
🏆 Certificate of Completion
</h2>

<p>
This certifies that
</p>

<p class="student-name">

${name}

</p>

<p>
successfully completed QuizMaster
</p>

<p>

Score:
${score}/${selectedQuestions.length}

</p>

<p>

Percentage:
${percentage}%

</p>

<p>

Date:
${today}

</p>

`;

}



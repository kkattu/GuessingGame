let randomNumber;
let attempts;
let lastGuess = null;
let wins = 0;
let losses = 0;



let diff_level = document.getElementById("dlvl");

function random() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
}

random();
disableInput();

function easy(){
    attempts = 20;
    diff_level.innerHTML="You have 20 attempts!";
    enableInput();
    document.getElementById("medium").disabled = true;
    document.getElementById("hard").disabled = true;
    document.getElementById("superhard").disabled = true;
}

function medium() {
    attempts=10;
    diff_level.innerHTML="You have 10 attempts!";
    enableInput();
    document.getElementById("easy").disabled = true;
    document.getElementById("hard").disabled = true;
    document.getElementById("superhard").disabled = true;
}

function hard() {
    attempts = 5;
    diff_level.innerHTML="You have 5 attempts!";
    enableInput();
    document.getElementById("easy").disabled = true;
    document.getElementById("medium").disabled = true;
    document.getElementById("superhard").disabled = true;
}

function superhard(){
    attempts = 3 ;
    diff_level.innerHTML="You have 3 attempts!";
    enableInput();
    document.getElementById("easy").disabled = true;
    document.getElementById("medium").disabled = true;
    document.getElementById("hard").disabled = true;
}

function disableLevels() {
    document.getElementById("easy").disabled = true;
    document.getElementById("medium").disabled = true;
    document.getElementById("hard").disabled = true;
    document.getElementById("superhard").disabled = true;
}

function enableLevels() {
    document.getElementById("easy").disabled = false;
    document.getElementById("medium").disabled = false;
    document.getElementById("hard").disabled = false;
    document.getElementById("superhard").disabled = false;
}

function disableInput(){
    document.getElementById("guess").disabled = true;
    document.getElementById("submit").disabled = true;
}

function enableInput() {
    document.getElementById("guess").disabled = false;
    document.getElementById("submit").disabled = false;
}

function resetRound() {
    enableLevels();
    disableInput();
    document.getElementById("guess").value = "";

    let feedbackElement = document.getElementById("feedback");
    feedbackElement.innerHTML = "";
    feedbackElement.style.color = "black";
    document.getElementById("feedback2").innerHTML="";

    lastGuess= null;
    random();
}

function resetGame() {
    let ans = confirm("Are you sure you want to reset the game? You will lose your score! ");

    if(ans){
    resetRound();
    wins=0;
    losses=0;
    document.getElementById("wins").innerHTML = "Wins: " + wins;
    document.getElementById("losses").innerHTML = "Losses: " + losses;
    }

}
    
function checkGuess(){
  
let inputElement = document.getElementById("guess");
let feedbackElement= document.getElementById("feedback");
 
let guess = Number(inputElement.value); 
//if I dont add the Number() then guess will be a string because of the .value
if (guess>100) {
    feedbackElement.innerHTML="Invalid guess: Out of range!"
    feedbackElement.style.color="red";
    return;
}
if (inputElement.value.trim() === "") {
        feedbackElement.innerHTML = "Please enter a number!";
        feedbackElement.style.color = "red";
        return;
}
if(guess == lastGuess){
    feedbackElement.innerHTML = "Please enter a different number";
    feedbackElement.style.color = "red";
    return;
}

attempts--;

while(attempts>0){


lastGuess = guess;
if (guess===randomNumber){
    attempts=-1;
    feedbackElement.innerHTML="You guessed correct!";
    feedbackElement.style.color= "green";
    wins++;
    document.getElementById("wins").innerHTML= "Wins: " + wins;
    break;
}
else if(guess<randomNumber){
    feedbackElement.innerHTML="Too low :(...Try again!. Number of attempts left: " + attempts;
    feedbackElement.style.color="red";
    break;
    
}
else {
        feedbackElement.innerHTML="Too high :(...Try again!. Number of attempts left: " + attempts;
        feedbackElement.style.color="red";
        break;
}
} 

if(attempts==0){
    feedbackElement.innerHTML="The correct answer was " + randomNumber;
    feedbackElement.style.color="red";
    losses++;
    document.getElementById("feedback2").innerHTML = "Better luck next time!";
    document.getElementById("losses").innerHTML= "Losses: " + losses;

}
  
}

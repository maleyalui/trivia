const { log } = require("console");
const readline = require(`readline`);

//Readline Interface for CLI 
const rl = readline.createInterface({
    input:process.stdin,
    output: process.stdout
});

//Array of trivia questions
const questions = [
    {
      question: "What is the capital of France?",
      options:["Paris","London", "Berlin","Madrid"],
      correct: 0 //Answer  
    },
    {
    question: "Which planet is known as the Red Planet?",
    options:["Earth","Mars", "Jupiter","Venus"],
    correct: 1 //Answer  
    },
    {
    question: "When is Christams celebrated?",
    options:["1st January","25th December", "31st June","21st August"],
    correct: 1 //Answer  
    }
];

//Global variables for game state
let score = 0; //Tracks current question
let currentQuestionIndex = 0; //Takes current qustion

//Function to displays question, and options
function askQuestion(){
    //Checks if all questions are answered
    if(currentQuestionIndex >= questions.length){
        endGame();
        return;
    }
    const q =questions [currentQuestionIndex];
    console.log(`\nQuestion ${currentQuestionIndex + 1}: ${q.question}`);

    //Map to format options and display them (array iteration method)
   q.options.map((opt, idx) => `${idx + 1}. ${opt}`).forEach(line => console.log(line));

   //Satrt a 10 second timer for the question
   const timer = setTimeout(() => {
    console.log("Time's up! Moving to the next question.");
    currentQuestionIndex++; //increament to the next question
    askQuestion(); //Recurvie all for nest question
   },10000); //10 seconds

   //Prompt for user answer asynchronously
   rl.question("Your answer (1-4):", (answer) => {
    clearTimeout(timer); //Clear timmer if answered in time
    const ans = parseInt(answer) - 1; //convert to 0-based index

    //Validate input and provide feedback
    if(isNaN(ans) || ans < 0 || ans >=q.options.length){
        console.log("Invalid input. Please enter a number between 1 and 4");
        askQuestion(); //Retry the same question
        return;
    }
    if(ans === q.correct) {
        console.log("Correct!");
        score++;
    } else{
        console.log(`Incorrect! The correct answer was: ${q.options[q.correct]}`);  
    }
    currentQuestionIndex++; //Move to next question
    askQuestion(); //Recursivee calli
 });
}

//function to end game
function endGame() {
    console.log(`\nGame over! Your final score: ${score}/${questions.length}`);
    rl.close(); //Close the readline interface  
}

//function to start the game
function startGame() {
    console.log("Welcome to the Trivia Quiz!");
    console.log("You have 10 seconds per question. Answer by entering the number (1-4).");
    askQuestion(); //Start with the firt question
}

//Start the game
startGame();
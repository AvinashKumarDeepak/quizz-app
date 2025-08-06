  // Array of question objects
  const questions =[{               
    ques: "Which of these is NOT a Titan in Attack on Titan?",
    a: "Armored Titan",
    b: "Beast Titan",
    c: "Crystal Titan",
    d: "Colossal Titan",
    correct: "c"
  },
{
    ques: "What is the name of Gojo Satoru's technique in Jujutsu Kaisen?",
    a: "Domain Expansion: Void",
    b: "Infinity Barrier",
    c: "Six Eyes",
    d: "Limitless Void",
    correct: "d"
 },
{
    ques: "Which anime features a game called Gungi?",
    a: "Naruto",
    b: "Bleach",
    c: "Hunter x Hunter",
    d: "One Piece",
    correct: "c"
  },
{
    ques: "What is the name of the virtual world in Sword Art Online?",
    a: "The World",
    b: "Alfheim",
    c: "Aincrad",
    d: "Overlord",
    correct: "c"
  },
{
    ques: "What is the name of Ichigo’s sword in Bleach?",
    a: "Zangetsu",
    b: "Kyoka Suigetsu",
    c: "Benihime",
    d: "Senbonzakura",
    correct: "a"
  },
  ]

// Variables to track current question, total questions, and scores

let index = 0  // Pehla ques decide krta hai (current ques index)
let total =  questions.length     // Total number of questions
let right=0, wrong = 0;          // score counters
const quesBox = document.getElementById("quesBox")  // Question display box
const optionInputs = document.querySelectorAll(".options") // All radio inputs for options

// Load the current question and its options
function loadQues(){
    if(index == total){
        return endQuiz()          // End quizz if all questions done.
    }
    reset()      // Uncheck all options for the next question.
    const data = questions[index]   //"Get the current question object (based on index) and store it in the variable data."
    quesBox.innerText = `${index+1}) ${data.ques}`;
    optionInputs[0].nextElementSibling.innerText= data.a;// Each optionInputs[] is an <input> (radio button)
    optionInputs[1].nextElementSibling.innerText= data.b;// .nextElementSibling goes to the <label> right next to it
    optionInputs[2].nextElementSibling.innerText= data.c;// .innerText = data.X puts the option text (A, B, C, D) there
    optionInputs[3].nextElementSibling.innerText= data.d;
}

// Handle submit button click
function submitQuiz(){     // Called when user clicks Submit button.
    const data = questions[index];       // Get current question 
    const ans = getAnswer()           // User's selected answer
    if(ans == data.correct){
        right++;  // Increase score for correct answer
     }
     else{
        wrong++;  //Increase count for wrong answer
     }
     index++;     // Move to next question
     loadQues();  // Load the next question 
     return;
}

// Get the selected option
function getAnswer(){          //Check which radio button is selected.
      optionInputs.forEach(function(input){
        if(input.checked){
           selected = input.value ;    
        }
    });
    return selected;
 }

 // Uncheck all options(radio buttons) before showing next question
 function reset(){        
      optionInputs.forEach(function(input){
        input.checked = false;
  }
)}

// Show final result when quiz ends
function endQuiz(){
    document.getElementById("quiz-container").innerHTML = `
    <div style="text-align:center">
    <h3> Thankyou for playing the Quiz </h3>
    <h2> ${right}/ ${total} are correct
    </div>`

}


// Load the first question initially
loadQues()

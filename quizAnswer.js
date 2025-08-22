//?
const questions = [
    {
       question: "What keyword is used to declare a variable in JavaScript?",
       options: ["var","int","define"],
       answer:"var"
    },
    {
        question:"How do you write a comment in JavaScript?",
        options:["<! comment >","# comment","// comment" ],
        answer:"// comment"
    },
     {
        question:"Which symbol is used to end a statement in JavaScript?",
        options:["period","semi-colon","colon"],
        answer:"semi-colon"
    },
    {
        question:"How can you create a shallow copy of an array originalArray?",
        options:["const copy = originalArray;","const copy = originalArray.slice();","const copy = originalArray.splice();"],
        answer:"const copy = originalArray.slice();"
    },
    {
        question:"Which of the following method that creates a new array with elements that pass a test implemented by a provided function?",
        options:["forEach()","map()","filter()"],
        answer:"filter()"
    }

];

let currentQuestionIndex = 0;
let score = 0;

localStorage.setItem("quizScore",score)

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");

    function showQuestion(){
        document.getElementById("question");
            resetState();
            const currentQuestion = questions[currentQuestionIndex];
            questionElement.textContent = currentQuestion.question;

            currentQuestion.options.forEach(options =>{
                const button = document.createElement("button")
                button.textContent = options;
                button.onclick =selectAnswer;
                optionsElement.appendChild(button);
        });
    }

    function resetState(){
        nextBtn.style.display = "none";
  while (optionsElement.firstChild) {
    optionsElement.removeChild(optionsElement.firstChild);

        }
        scoreElement.textContent = "";
    }
    function selectAnswer(e){
        const selectedBtn = e.target;
        const answer = questions[currentQuestionIndex].answer;

                if(selectedBtn.disabled) return;

                if (selectedBtn.textContent === answer ){
                    score++;
                    
                    }

                Array.from(optionsElement.children).forEach(button =>{
                    button.disabled = true;
                if(button.textContent === answer){
                    button.style.background = "green";
                    button.style.color ="white";   
                }else if(button === selectedBtn){
                    button.style.background = "red";
                    button.style.color = "white";
                }
        });
         nextBtn.style.display = "inline";
    }

            nextBtn.onclick = () =>{
                currentQuestionIndex++;
                if (currentQuestionIndex < questions.length){
                    showQuestion();
                }else{
                    showScore();
                }
            }

        function showScore(){
            resetState();
            questionElement.textContent = "Congrats! Quiz Completed.";
            scoreElement.textContent = `Your score: ${score} out of ${questions.length}`;
            
            
            localStorage.getItem('quizScore', score);
        }
        document.addEventListener('DOMContentLoaded', () =>{
            showQuestion();
        });

 
let btnBack = document.getElementById("back");
let startBtn = document.getElementById("start");
let time = document.getElementById("time");
let exa = document.getElementById("question");
let number = document.getElementById("number");
let progressBar = document.getElementById("progress-bar");
let btnAnswer = document.getElementById("answerButton");
let Prev=document.getElementById("prev");
let Next=document.getElementById("next");
let store = "";
let z = 0;
let x;
let m = 0;
let r = 0;
let c = 1;
let w = 1;
let userAnswers = [];
let Questions = [
  {
    question:
      "Who sang the title song for the latest Bond film, No Time to Die?",
    answers: ["Adele", "Sam Smith", "Billie Eilish", "Ed Sheeran"],
    correctAnswer: "Billie Eilish",
  },
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: "Mars",
  },
  {
    question: "Who wrote Romeo and Juliet?",
    answers: [
      "Charles Dickens",
      "William Shakespeare",
      "Mark Twain",
      "Jane Austen",
    ],
    correctAnswer: "William Shakespeare",
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean",
    ],
    correctAnswer: "Pacific Ocean",
  },
  {
    question: "Which country invented pizza?",
    answers: ["France", "Italy", "Spain", "Greece"],
    correctAnswer: "Italy",
  },
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Tool Multi Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Which animal is known as the King of the Jungle?",
    answers: ["Tiger", "Elephant", "Lion", "Cheetah"],
    correctAnswer: "Lion",
  },
  {
    question: "How many continents are there?",
    answers: ["5", "6", "7", "8"],
    correctAnswer: "7",
  },
  {
    question: "Which language is used for web apps?",
    answers: ["Python", "Java", "JavaScript", "C++"],
    correctAnswer: "JavaScript",
  },
];
if (btnBack) {
    btnBack.addEventListener("click", function () {
    window.location.href="index.html";
});
} else {
  startBtn.addEventListener("click", () => {
    window.location.href = "quiz.html";
    clearAnswer();
  });
}
showData();
let i = 30;
function timeCount() {
  if (i >= 0) {
    time.innerHTML = `<span class="position-absolute top-0 end-0 ">0:${i < 10 ? "0" + i : i}</span>`;
    i--;
  } else {
  clearInterval(counter);
  Swal.fire({
  title: "Time Out!",
  imageUrl: "image/icons8-time-out-64.png",
  imageWidth: 100,
  imageHeight: 100,
      html: `
        <button id="reloadBtn" class="swal2-confirm swal2-styled">
          Try Again
        </button>
      `,
   showConfirmButton: false
});
      document.getElementById("reloadBtn").addEventListener("click", () => {
        clearAnswer();
        location.reload();
      });
  }
}
// Start count when click Start Btn
timeCount();
let counter=setInterval(timeCount, 1000);
function showData(q) {
    m = m + 100 / Questions.length;

    if (z < Questions.length) {
    progressBar.style = `width:${m}%`;
    number.innerHTML = `<span>${z + 1}/${Questions.length}</span>`;
    exa.innerHTML = `<p>${Questions[z].question}</p>`;
    }
    if (q) {
      store = q.innerText;

    if (store === Questions[z - 1].correctAnswer) {
        localStorage.setItem("correctAnswer", c);
        c++;
    } else {
        localStorage.setItem("wrongAnswer", w);
        w++;
    }
    }
    localStorage.setItem('z',z+1)
    showResult();
    z++;
    showAnswer();
}
function showAnswer() {
    let box = "";
    console.log()
    for (r = 0; r < Questions[z - 1].answers.length; r++) {
      let activebutton=userAnswers[z-1]==Questions[z - 1].answers[r]? "active":" ";
    box += `<button class="btn btn-outline-primary text-black w-75 mt-3 button ${activebutton}"  onclick="select(this)">${Questions[z - 1].answers[r]}</button>`;
    }
    btnAnswer.innerHTML = box;
    if(z==1){
        Prev.classList.add('no-hover')
        Next.classList.add('no-hover')
    }else if(z<Questions.length){
        Prev.classList.remove('no-hover');
    }
}
function showResult() {
        if (z == Questions.length) {
            NumberofCorrect = localStorage.getItem("correctAnswer");
            NumberofWrong = localStorage.getItem("wrongAnswer");
            console.log("correctAnswer:", NumberofCorrect);
            console.log("WrongAnswer:", NumberofWrong);
            window.location.href = "showResult.html";
        }
}
function clearAnswer(){
    localStorage.clear();
}
function prevButton(){
    Prev.addEventListener("click",function(){
    if(z>1){
        z--;
        m = m - 100 / Questions.length;
    if (z < Questions.length) {
    progressBar.style = `width:${m}%`;
    number.innerHTML = `<span>${z}/${Questions.length}</span>`;
    exa.innerHTML = `<p>${Questions[z-1].question}</p>`;
    }
    showAnswer();
    }

    if(this){
        Next.classList.remove('no-hover')
    }
    })
}
function NextButton(){
    Next.addEventListener("click",()=>{
    x=Number(localStorage.getItem('z'));
  if(z<x){
      z++;
      m = m + 100 / Questions.length;
    if (z <= Questions.length) {
    progressBar.style = `width:${m}%`;
    number.innerHTML = `<span>${z}/${Questions.length}</span>`;
    exa.innerHTML = `<p>${Questions[z-1].question}</p>`;
    }
    showAnswer();
  }

    })
}
function select(q){
  let button=document.querySelectorAll(".button");
  button.forEach(element => {element.classList.remove("active")});
  q.classList.add("active")
  userAnswers[z - 1] = q.innerText;
  console.log(userAnswers[z-1])
  updateData();
  showData(q)
}
function updateData(){
let correct = 0;
let wrong = 0;

    userAnswers.forEach((answer, index) => {
        if (answer === Questions[index].correctAnswer) {
            correct++;
        } else {
            wrong++;
        }
    });

    localStorage.setItem("correctAnswer", correct);
    localStorage.setItem("wrongAnswer", wrong);
}
NextButton();
prevButton();


let showResults=document.getElementById("showResult");
let btnBack = document.getElementById("back");
let NumberofCorrect = localStorage.getItem("correctAnswer");
let NumberofWrong = localStorage.getItem("wrongAnswer");
let NumberofQuetion = localStorage.getItem("z");
let Start=document.getElementById("start");

console.log(NumberofQuetion)


  function start(){
      localStorage.clear();
    window.location.href="quiz.html";
  }

if (btnBack) {
  btnBack.addEventListener("click", function () {
      localStorage.clear();
    window.history.back();
  });
}

if(NumberofCorrect>NumberofQuetion){
  Swal.fire({
  title: "Successful",
  icon: "success",
  draggable: true
});
}else{

Swal.fire({
  title: "Fail",
  icon: "error",
  draggable: true
});
}
showResults.innerHTML=`
    <div class="col-md-6">
                <p class="fs-3 text-success"><i class="fa-solid fa-circle-check text-success fs-1"></i> Correct Answer</p>
                <p class="fs-2">${NumberofCorrect} </p>
    </div>
    <div class="col-md-6">
                <p class="fs-3 text-danger" ><i class="fa-solid fa-circle-xmark text-danger fs-1"></i>Wrong Answer</p>
                <p class="fs-2">${NumberofWrong}</p>
    </div>
    <div class="col-md-12 mt-3 p-3">
        <button class="btn btn-primary" id="start" onclick="start()">Start Again <i class="fa-solid fa-arrow-right"></i></button>
    </div>

`
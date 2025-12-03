const p1btn= document.querySelector("#p1btn");
const p2btn= document.querySelector("#p2btn");
const resetbtn = document.querySelector("#reset")
const p1score=document.querySelector("#p1Score");
const p2score=document.querySelector("#p2Score");
const winSelect = document.querySelector("#playto");

let p1display=0;
let p2display=0;
let winningScore = 3;
let gameOver = false;

p1btn.addEventListener("click", function(){
    if(!gameOver){
        p1display +=1;
        if(p1display === winningScore){
            gameOver = true;
            p1score.classList.add("has-text-success");
            p2score.classList.add("has-text-danger");
            p1btn.disabled = true;
            p2btn.disabled = true;
    }
    p1score.textContent = p1display;}
})
p2btn.addEventListener("click", function(){
    if(!gameOver){
        p2display +=1;
        if(p2display === winningScore){
            gameOver = true;
            p2score.classList.add("has-text-success");
            p1score.classList.add("has-text-danger");
            p1btn.disabled = true;
            p2btn.disabled = true;
    }
    p2score.textContent = p2display;}
})

winSelect.addEventListener("change",function(){
    winningScore = parseInt(this.value);
    reset();
})
resetbtn.addEventListener("click", reset)

function reset(){
    gameOver = false;
    p1score.innerText = 0;
    p2score.innerText = 0;
    p1display = 0;
    p2display = 0;
    p1score.classList.remove('has-text-success','has-text-danger');
    p2score.classList.remove('has-text-success','has-text-danger');
    p1btn.disabled = false;
    p2btn.disabled = false;
}
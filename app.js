let gameSeq=[];
let userSeq=[];


let randomColor=["red" , "green" , "orange" ,"blue"];
let h2= document.querySelector("h2");

let start=false;
 let higestscore=0;
let level=0;


document.addEventListener("keypress",function(){
   if(start == false){
        console.log("started");
        start=true;

        levelUp();
   }
});

function flash(btn){
btn.classList.add("flashCol");
setTimeout(function(){
    btn.classList.remove("flashCol");

},250);

}

function levelUp(){
    userSeq=[];
    level++;
h2.innerText="Level "+level;
let randomIdx = Math.floor(Math.random()*4);
console.log(randomIdx);
let ran = randomColor[randomIdx];
let ranButn=document.querySelector(`.${ran}`);
gameSeq.push(ran);
console.log(gameSeq);

flash(ranButn);

}

function checkAns(idx){
 



  if(gameSeq[idx] === userSeq[idx]){
    if(userSeq.length == gameSeq.length){
       setTimeout(levelUp,1000);
    }
  }
  else{
    h2.innerHTML=`game over..... Your score is : <b> ${level}</b> <br> press any key to Restart`;
     document.body.style.backgroundColor="red";
    setTimeout(function(){
      document.body.style.backgroundColor="white";
    },250);

   
 if(higestscore <level){
    higestscore=level;
    let h3=document.querySelector("h3");
    h3.innerText="Higest Score is "+higestscore;
 }
    reset();
  }
}

function userPress(){
    let btnU= this;
   btnU.classList.add("flashColU");
 
setTimeout(function(){
    btnU.classList.remove("flashColU");

},250);
   
   userBtn=btnU.getAttribute('id');
   userSeq.push(userBtn);
   
   checkAns(userSeq.length-1);

}



let allbtns=document.querySelectorAll(".btn");

for(btnss of allbtns){
    btnss.addEventListener("click",userPress );
}

function reset(){
    start=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}

 
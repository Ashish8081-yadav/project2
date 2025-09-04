let gameSeq=[];
let userSeq = [];

let btns = ["green" , "red" , "green" , "purple"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress" , function(){
  if(started == false){
    console.log("game started");
    started =true;


    levelUp();
  }
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");       
    }, 250);
    
}


function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");       
    }, 250);
    
}

function levelUp(){
    userSeq ={};
    level++;
    h2.innerText = `level ${level}`;



      // random btn choose
      let randomIdx = Math.floor(Math.random()*3);
     let randomColor =btns[randomIdx];
     let randombtn = document.querySelector(`.${randomColor}`);
     //  console.log(randomIdx);
    gameflash(randombtn);
    gameSeq.push(randomColor);
    
}


function checked(idx){
  //  console.log("curr level:" , level);

  if(userSeq[idx] ==gameSeq[idx] ){
   if(userSeq.length == gameSeq.length);{
    setTimeout(levelUp , 1000);
  
   }

  }else{
    h2.innerText = `game over! ${level}`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },150)
    reset();


    
  }

}

function btnPress(){
     console.log(this);
    let btn = this;
  userflash(btn);
  userColor= btn.getAttribute("id");
 
  // userSeq.push(userColor);

  checked(userSeq-1);

}
let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click" , btnPress);
}

function reset(){
    started = false;
    gameSeq =[];
    userSeq = [];
    level = 0;

}

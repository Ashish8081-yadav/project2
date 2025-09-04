// let btns = document.querySelectorAll("button");
 //for(btn of btns){
   // btn.onclick =sayhello;
  //  btn.onmouseenter=function(){
  //      console.log("mouse on btn");
 //   }
  // }

 // function sayhello(){
 //  alert("clicked")
// };

// Event listener :- isme hm event ki value multiole bar set kr skte h 
// onclick me hm kevl ek hi value excute ke skte h
// element.addEventlistener(event , callback)

 //for(btn of btns){
     //btn.addEventListener("click" , c);
   //  btn.addEventListener("click" , d);
 //}

 //function c(){
   //  alert("click1");
 //}

  //function d(){
  //  alert("click2");
   //}



   let btn = document.querySelector("button");
   btn.addEventListener("click" , function(){
    let h3 = document.querySelector("h3");
    let randomcolor = getrandomcolor();
    h3.innerText = randomcolor;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomcolor ;


    console.log("color updated");

   });

   function getrandomcolor(){
    let red = Math.floor(Math.random()*255);
    let green = Math.floor(Math.random()*255);
    let blue = Math.floor(Math.random()*255);

    let color = `rgb(${red} , ${green} , ${blue})`
    return color;
   };



































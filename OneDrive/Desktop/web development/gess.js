const max= prompt("enter the max number");

const random= Math.floor(Math.random()*max)+1;
let gess= prompt("gess the number");
while(true){
    if(gess=="quit"){
        console.log("user quit");
        break;
    }
    if(gess==random){
        console.log("u are right");
        break;
    }else if(gess<random){
        gess=prompt("your gess was too small, try again");

    }  else{
        gess=prompt("your gess was  too large ,try againn")
    }

}

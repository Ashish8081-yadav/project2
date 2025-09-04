// arithmetic operator
let a=10;
let b=20;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a+b+a);
console.log(a++);
console.log(a);
console.log(++a);

// comparision operator 

let age = 18;
console.log(age>18);
console.log(age<18);
console.log(age==18);
console.log(age<=17);
console.log(age>=17);
console.log(age>=18);

// comparison for non numbers (character as a based on unique code) search in google js for uniqued
console.log(a <b);  // small me a< b<c<d<e.....
console.log("A"<"B"); // A<B<C<D<E ......
console.log("*" < "&");


  // conditinal statements 

let color = "red" ;
if (color == "red"){
    console.log("stop");
}
else if(color=="yellow"){
    console.log("go slow")
}
else if (color == "green"){
    console.log("go")
}
else{
    console.log(" traffic light is broken");
}


let size= "xll";

if (size== "xl"){
    console.log(250);

}else if( size== "l"){
    console.log(200);
}
else if(size == "s")
    {
    console.log(50);
}
else{
    console.log("not avilable ")
}
// switch statement 

let colors="red";
switch(colors){
    case"red":
    console.log("stop");
    break;
    case "yellow":
        console.log("slow");
        break;
    case "green":
        console.log("go")   
        default:
            console.log("broken") ;

}

  //alert("yes");
 // prompt("enter your name");

 // assignment lecture non2


 // question no 1
 let num = 2840;

 if(num%10==0){
    console.log("good")
 }else{
      console.log("bad")
 }

 // question no 2

  let name = prompt("enter name");
  let age1 = prompt("enter age ");

  alert(`${name} is ${age1} year old `);

  // question no  3

  let quarter =3;

  switch(quarter){
    case 1: console.log("jan , feb , mar");
    break;
    case 2: console.log("apr , may , june");
    break;
    case 3: console.log("julu , aug,sep");
    break;
    case 4:console.log("oct", "nov","dec");;
    break;
    default:console.log("not default");
  }


  // question 4  

  let str = "apples";
  if((str[0] =='a'|| start[0]=='A')  && (str.length>5)){
    console.log("golden string");
    
  }else{
    console.log("not a golden string")
  }

  // question no 5

  let A=5;
  let B=12;
  let C = 15;

if (A >B){
  if(A >C){
    console.log(A , "is greatest");

  }else{
    console.log(C,"is largets")
  }
}else{
    if(B >C){
        console.log(B , "is largest");

    }else{
        console.log(C ,"c is largest");
    }
}

// question no 6 

let num1= 32;
let num2= 4752;

if((num1%10== num2%10)){
    console.log("number have the same last digit which is ", num1%10);

}else{
    console.log("numbers do not have  the same  last digit ")

}

// methos in js 
// trim method 
// str.trim()   " trim whitespaces from both ends of sring & return a new one."

let msg =  "    heello  ";
newpass= msg.trim();
console.log(newpass);

// .tolower() case and .upeercase()

let n= "ApNa "
nam= n.toUpperCase(n);
console.log(nam);
nam2 = n.toLowerCase(n);
 console.log(nam2);


 // string methods with Argumemts

 // arguments is a some valve that we pass to the method 
 // formate is :- stringName.methodname(arg)
 // indexOf :- returns the first index of occurance of some valve in string. or gives -1 if not found 
 // let str = "loveCodinng";
 // example:- str.indexOf("love")  // ans:- 1
 // str.indexof("j"); ans :- -1 (not found)


  let str1= "ashis"
   let h = str1.indexOf("i");
  console.log(h);

  //  method chaining ( ek sath multiple methods use krna )

  let m= "   helllo "
  let g= m.trim(m).toUpperCase(m);
  console.log(g);

  // slice method (kat dena string ko)
  let a1= "loveCoding"
  let d= a1.slice(4);
  let e= a1.slice(0,4);
  console.log(d);
  console.log(e);

  // replace method ():- searches a value in the string & return a new string with the value replaced

  let msg2= "iLOVEcoding";
 let s= msg2.replace("LOVE", "do"); // yha LOVE ki jgh do ho gya 
 console.log(s);


 // repeat method ():-returns a string with nimber of copies of a string

 let str3=  "mango";
let f=  str3.repeat(3);
console.log(f);


// practice questions

let msg11= "help!"
let aa=msg11.trim().toUpperCase();
console.log(aa);

//2 

let stri= "ApnaCollage";
let n1=stri.slice(4,9);
console.log(n1);
let n2= stri.indexOf("na");
console.log(n2);
let n3=  stri.replace("Apna" , "out");
console.log(n3);


// array methods

// . push():-add to end  
// .pop():- delete from  end & returns it
// .unshift():- add to start
// . shift() :-delete from start & returns it
// . include():-  search for  value  (true or false)
//. indexOf():- return index of something
// . concat():- merge two arrays
//  .reverse():-reverse an array
//  .slice:- copies a portion of an array
// . splice():-remove/replace/ add elements in place 
// splice(start.deleteCount,item0...itemN)
//.sort():- sorts an array





let cara=["a","d","l"];
let car= cara.push("t");
console.log(car);

// array references(address in memeory)
for(let i=2; i<=10;i=i+2){
  console.log(i);
}

let man=["a","d","e"];
for(let i=0; i<man.length;i++){
  console.log(i, man[i]);
}

// for of loop 
// example :- for(elememnt of collecton){
 //do somthing}

 let fr= ["a","aa","l"];
 for (f of fr){
  console.log(f);
 }


 // java script object literals 

 //:- used to store keyed collections & complex rntities
 // inko key value pair me rkhte h  or usko prpperties khte h
 // objects are a  collection of properties 

 // syntax :-
 let student = {
  name:"ashish",
  age:"22",
  mar:"322"
 }
 console.log(student);


 // practice question

 let twiitter ={
  username:"ashsish",
  content:"digital",
  likes:70,
  repost:56,
  tags:["ma","ad","d"]


 }
 console.log(twiitter);
 


 // get values:- js automaticaly convert objects keys to strings
 //  even if made the number as a key , the number will be converted to string .

 // math objects in java script :- 
 // Mth:- math.abs(n)  :-  for the absulete value 
 // Math.pow(a,b) :- for the power calculating
 // Math.floor(n) :- nearest , smallest , integer value
 // Math.ceil(n):- larger nearest integer value
 // Math.random():- koi bhi random value de deta bs 1 kbhi nhi deta 

 // properties 
 // Math.Pi
 // Math.E



 // function in java script 

 function hello(){
  console.log("hello");

 }

 hello();


 function lu(){

  for(let i=0; i<5;i++){
    console.log("hii")
  }
  console.log("as")

 }
 lu();


 // praxtice question roll dice

 function rolldice(){
  let rand=  Math.floor(Math.random()*6)+1;
  console.log(rand);
 }

 rolldice();


 // functions with arguments :-  value we pass to  the function
// function me argument ke order matter krte h hm last vale ko miss kr skte pr first vale ko nhi 
 function name1(name , age){
  console.log( `${name} age is ${age}` );
  
 }
 name1("ashish",23);


 // multiple time fuction ko call krna with loop 
 function multigreet(func ,  cout){  // higher order function khte h
  for(let i=0; i<=cout ;i++){
    func();
  }

 }
 let greet = function(){
  console.log("hello");
 }

 multigreet(greet , 10);

 // prctice question 

  function oddOrevenFactory(request){
  if(request=="odd"){
    let odd= function(n){
      console.log(!(n%2==0));
    }
    return odd;
  }

  else if (request=="even"){

     
    let even = function(n){
      console.log((n%2==0));
    }
    return even;
  }else{
    console.log("wrong request");
  }

}
  let request= "odd";  // even 

 // jb object ke liye function ko define krna hota h to inhi function ko hm method khte h ;
 // yani jo function objection ke andar define hote h unhe hm method khte h

const calculator={
  add:function(a,b){
    return a+b;
  },
  subtract :function(a,b){
    return(a-b);
  }, 
  mul:function(a,b){
    return(a*b);
  }

}

// or 
const cal={
  add(a,b){
    return(a+b);
  },
  sub(a,b){
    return (a-b);
  },
  mul(a,b){
    return(a*b);
  }


}



// this keyword :- "this" keyword refers to an object that is exciting the current piece of code.

const students={
  name:"as",
  age:12,
  eng:45,
  phy:67,
  math:34,
  getavg(){
    let avg=(this.eng + this.phy + this.math)/3;
    console.log(avg);

  }

}


// try and catch :-
// try:- the try statements allow you to define a block of code to be tested for errors while it is being excuted
// catch:- the catch statement allow you to  define a block of code to be excuted , if an error occurs in the block.


try{
  console.log(v);
}catch{
  console.log("variable v does mot")
}

// example:-

console.log("h1");
console.log("h1");
try{
  console.log(v);
}catch(err){
  console.log("ye error btata");
  console.log(err);
}
console.log("h3");
console.log("h3");




// Miscellaneous Topics :

//1. Arrow function:-  const func =  (arg1 , arg2, ..)=> {function definition}
// arrow functions name less functions hote h inke andar keyword bhi nhi hote directly hm apne argu,ents likhte h 


const sum= (a,b) =>{
  console.log(a+b);
}

// 
const pow=(a,b)=>{
  return a**b;

}

// 1.1 :- arrow function me implicet return 
// const func=(arg1 , arg2 , ..)=>{valve }
// example :- yja bs parenthesis rhte h curly ki jgh.

const mul  = (a,b) => (a*b) ;


// Set Timeout :- ye time out ke bad kvl ek bar function ko excute krega .

 // setTimeout(function , timeout)

 console.log("hi");

 setTimeout( ()=>{
  console.log("apna collage");
 
 },10000 );
 console.log("coding");


 // setInterval:-ye utne timeout ke bad function ko excute krega phir utne time ke liye rukega phir function ko excute krega , ye bar bar timeout ke bad function ko excute krta rhega 

 // setInterval(func, timeout)

  let id = setInterval(() => {
  console.log("hello");
  
 }, 2000);

   clearInterval(id);  
   //  :- isse  interval ruk jayega 




// this  keyword With Arrow Function
// normal function me this calling object pr  depend krega ki konsa object call krega
// jbki arrow function me ye dekhta ki parent ko  kisne call kiya (lexical scope)


// practice question 

 let id2=setInterval(()=>{
  console.log("mnnn");

},10000);

setTimeout(() => {
  clearInterval(id2);
  
}, 10000);


// lecture no 8

// forEach method:- arr.forEach(some function definition or name);

let arr=[1,2,3,5,6];
let print= function(el){
  console.log(el);
};
arr.forEach(print);






 










 


































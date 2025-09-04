
let arr=[1,2,3,4,5];
arr.forEach(function(el){
    console.log(el);

});

// 
let arr1=[
    
    {
    name:"asjsi",
    age:12,
},
{
    name:"asdf",
    age:23456,
},

];
arr.forEach((student)=> {
    console.log(student.name);
});


// map function :- 
// let newArr = arr.map(some function definition or name)

let num = [1,2,3,4];
let double = num.map((el) => {
    return el*2;
    
});




let students=[
    {
        name:"as",
        age:12,
    },
    {
      
        name:"qe",
        age:23,

    },
];

let gpa = students.map((el) => {
    return el.age / 2;
});



// filter function:-

// let newArr = arr.filter (some function definition or name);

let nums=[1,2,3,4,6,8,10];

let ans =  nums.filter((el) => {
   return el  % 2 == 0;
});


// Every function:- returns true if every elements of array gives true for some function . else returns false.

// arr.every(some function definition or name);
// agr sbhi "el" elements true honge tbhi answer true hoga vrna false hoga  ye logical AND ki trh hota h



// Some function:- returns true if some elements of array gives true for some function . else returns false.
// ye logical OR ki trh hota h 



// Reduce method :- reduce the array to a single value 

 // arr.reduce(reducer function with 2 variable for (accumulator , element) );

let numm =  [1,2,3];
let final= numm.reduce((result , el) =>{
    return  result + el;
});
console.log(final);




// spread :-  expand an iterable into multiple values 
// function func (...arr){{ do somthing} // 3 dots use krte h

let min =  [1,3,7,4,0];
let m=Math.min(...min);
console.log(m); // to  yha  ... ye hr ek value ko individual likh denge or minimum dee denge 




// rest  :- ye just opposit hota h spread ke 
// allow a function to take an indentinite number of a arguments and bandle them in an array

// function sum(...args){
//    return args.reduce((sum ,el) => sum+el );}



// Destructuiring :- storing values of array into multiple variables

let nam = ["as","add","gfb"];
let [winner , runnerup] = nam;
console.log(winner , runnerup); 
// names ke andar  jo 0 index pr h vo winner variable me storw hogi and inex 1 ki value runnerup me store hogi 



// destructuring in object literls  :-

const stu={
    nam:"asd",
    age:24,
    marks:58,
};

let {marks , age} = stu;







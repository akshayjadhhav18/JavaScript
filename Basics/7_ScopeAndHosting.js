//scope
//Global scope-Declared outside of the function
let name="Akshay";
function greet(){
    console.log("Hello "+name);
}
greet();


//Local Scope or Functional Scope
function greet2(){
    let name2="Jadhav";
    console.log("Hello "+name2);
}
greet2();

//Block Scope- variable present within {} is called as Block Scope.
//Its not applicable for var keyword only used as let or const

{
    let a =10;
    let b=20;
    console.log(a+b);
}


//Hosting:- 
//var Hosting:-
var a=10;
console.log(a);
   //hosting
var b;
console.log(b);
b=20;

//let Hosting
let c=30;
console.log(c);
    //hosting
let d;
console.log(d);
d=40;


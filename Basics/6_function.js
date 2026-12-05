function greet(name){
    return "Hello"+name;
}
console.log(greet(" Akshay"));

//Function Expression

const greet2=function(name){
    return "Hello"+name;

}
console.log(greet2(" Jadhav"));

//Arrow Function

const greet3=(name)=>{
    return "Hello"+name;
}
console.log(greet3(" Rohit"));
//short form
const greet4=name=>"Hello "+name;
console.log(greet4(" Rahul"));
// Complete these exercises:
// 1. Extract values from an array using destructuring.
// 2. Extract properties from an object using destructuring.
// 3. Combine two arrays using the spread operator.
// 4. Create an updated copy of an object using spread.
// 5. Write a function using rest parameters to calculate the sum of multiple numbers.
// 6. Print a person's details using template literals.

//1. Array destructuring
let arr=[12,23,31];
let[a,b,c]=arr;
console.log(a);
console.log(b);
console.log(c);

//2. Object Destructuring 

let student={
    name: "Akshay",
    age: 21,
    city:"Pune"
};
let {name,age,city}=student;
console.log(name);
console.log(age);
console.log(city);

//3. Combine Arrays using spread operator

let arr2=[...arr,1,2,3,4];
console.log(arr2);


//4. Create an updated copy of an object using spread.
let updatedStudent={
    ...student,
    education:"Engineering"
};
console.log(updatedStudent);

//5. Write a function using rest parameters to calculate the sum of multiple numbers.
function mul(...numbers){
    total=1;
    for(let num of numbers){
        total*=num;
    }
    return total;
}
console.log(mul(2,4,3));


//6. Print a person's details using template literals.
let fname="Akshay";
let lname="Jadhav";
let occupation="Developer";
console.log(`My Full name is ${fname} ${lname} and my Occupation is ${occupation}`);
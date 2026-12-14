// Use forEach() to print all numbers in an array.
// Use map() to square every number in an array.
// Use filter() to find even numbers.
//  Given student objects, use filter() to find students with marks greater than 60.
// Use map() to extract student names from the filtered array.

// 1. Use forEach() to print all numbers in an array.
let arr=[1,2,3,4,5];
arr.forEach(function(num){
    console.log(num);
});

// 2.Use map() to square every number in an array.
let result=arr.map(num=>num*num);
console.log(result);


// 3.Use filter() to find even numbers.

let even=arr.filter(num=>num%2==0);
console.log(even);

// 4. Given student objects, use filter() to find students with marks greater than 60.

let student=[
    {name:"Akshay",marks:65},
    {name:"Rahul",marks:35},
    {name:"Vijay", marks:68},
    {name:"Pratiksa", marks:90}
];
let passedStudents=student.filter(student=>student.marks>60);
console.log(passedStudents);

// 5.Use map() to extract student names from the filtered array.

let passedStudentsNames=passedStudents.map(student=>student.name);
console.log(passedStudentsNames);


// Create a student object containing:
// - Name
// - Age
// - Course
// - City
// - Marks
// Then perform these operations:
// 1. Display all properties.
// 2. Add an email property.
// 3. Update the student's age.
// 4. Delete the city property.
// 5. Create a method that displays the student's introduction using this.
// 6. Create an array containing three student objects and display their names.

let student = {
    name: "Akshay Jadhav",
    age: 20,
    course: "Computer Science",
    city: "Pune",
    marks: 85,
    
};

// 1. Display all properties
console.log("Student Properties:");
console.log(student);
// 2. Add an email property
student.email = "demo@mail.com";
console.log("After adding email property:");
console.log(student);
// 3. Update the student's age
student.age=22;
console.log("After updating age:");
console.log(student);
// 4. Delete the city property
delete student.city;
console.log("After deleting city property:");
console.log(student);
// 5. create a method that displays the student's introduction using this
let newStudent = {
    name: "John Doe",
    age: 20,
    course: "Computer Science",
    city: "New York",
    marks: 85,
    // Method to display student's introduction
    introduce: function() {
        return `Hello, my name is ${this.name}. I am ${this.age} years old and I study ${this.course}.`;
    }
};
console.log("Display of Information using THIS :-"+newStudent.introduce());
// 6. Create an array containing three student object and display their names
let allStudent =[
    {name: "Akshay", age: 20,city: "Pune"},
    {name: "Rahul", age: 21,city: "Mumbai"},
    {name: "Pratiksha", age: 22, city:"narayangoan"}

];
allStudent.forEach(student=>{
    console.log(student);
});
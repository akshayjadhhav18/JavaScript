// Method	Purpose                         	Return value
// find()	Find first matching element     	Element
// findIndex()	Find first matching index	    Index
// some()	Check whether any match	            Boolean
// every()	Check whether all match         	Boolean
// reduce()	Combine elements into one result	Accumulated value

//Question 1:- find the first even number
// const numbers = [3, 7, 9, 12, 15, 18];
// const result=numbers.find(num=>num%2==0);
// console.log(result);

// //Question 2:- Find the index of the first number greater than 50
// const numbers = [10, 20, 35, 60, 80];
// const result=numbers.findIndex(num=>num>50);
// console.log(result);
// Question 3:- Check whether at least one student passed
// const marks = [25, 35, 45, 70, 80];
// console.log(marks.some(num=>num>=40));
// //Question 4:- Check whether all numbers are positive
// const numbers = [10, 20, 30, 40];
// console.log(numbers.every(num=>num>0));

//Question 5:-Calculate the total salary using reduce()
const salaries = [15000, 20000, 25000, 30000];
const total = salaries.reduce((sum, num) => {
    return sum + num;
}, 0);
console.log(total);

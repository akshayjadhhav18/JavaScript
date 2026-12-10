//Question 1:- Write a function to check whether a number is even or odd.
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(checkEvenOdd(5));

//Question 2:- Find the largest of three numbers using a function.
function findLargest(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}
console.log(findLargest(5, 10, 3));

//Question 3:- Create a arrow function to calculate the square of a number.
const square = (num) => num * num;
console.log(square(4));

//Question 4:- Write a factorial number using a function.
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
console.log(factorial(5));

//Question 5:-Create a callback function to perform addition and subtraction of two numbers.
function performOperation(a, b, operation) {
    return operation(a, b);
}
console.log(performOperation(5, 3, (x, y) => x + y));
console.log(performOperation(5, 3, (x, y) => x - y));
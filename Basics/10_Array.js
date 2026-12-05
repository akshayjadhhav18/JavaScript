let arr=[11,"Akshay",232,215];
// console.log(arr);
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);

//Array operations

//adding element at last index-push()
console.log("Push Operation")
arr.push(231);
console.log(arr);

//adding element at 0th index-unshift()
console.log("Unshift Operation")
arr.unshift(1);
console.log(arr);

//finding size of array

let size=arr.length;
console.log("Size of an array- "+size);

//removing element from last index-pop()
console.log("Pop Operation");
arr.pop();
console.log(arr);
//removing element from 0th index-shift()
console.log("Shift Operation");
arr.shift();
console.log(arr);

//finding index of element in array
console.log("Index of element in array");
let index=arr.indexOf(232);
console.log(index);
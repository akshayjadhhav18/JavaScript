let a=20;
let nationality="USA";

//If else
console.log("-----------------------Nested If-Else---------------------");

if(a>10){
    if(nationality=="Indian"){
        console.log("Eligible");
    }else{
        console.log("Nationality Must be Indian.");
    }
}else{
    console.log("Age Must be greater than 18.");
}

// Simplified
console.log("-----------------------If-Else---------------------");

if(a>18&& nationality=="Indian"){
    console.log("Eligible");
}else{
    console.log("Not Eligible");
}

//ternary operator
console.log("-----------------------Ternary Operator---------------------");
let age=18;
let text=(age>=18)? "Adult":"Minor";
console.log(text)
if(true)
{
    console.log("you are eligible to vote");
}

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");

const prompt = require("prompt-sync")();
age=prompt("Enter your age: ");

if (age >= 18) {
    console.log("you are eligible to vote")
} else {
    console.log("you are not eligible to vote")
}

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");


const prompt = require("prompt-sync")();
score=prompt("Enter score: ");

if(score>=80)
{
    console.log("Grade A");
}
else if(score>=60)
{
    console.log("Grade B");
}
else if(score>=50)
{
    console.log("Grade C");
}
else if(score>=30)
{
    console.log("Grade D");
}
else
{
    console.log("Fail");
}

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");

const prompt=require("prompt-sync")();
let week=prompt("enter the week number: ");

switch(week)
{
    case "1":
        console.log("Monday");
        break;
    case "2":
        console.log("Tuesday");
        break;
    case "3":
        console.log("Thursday");
        break;
    case "4":
        console.log("Friday");
        break;
    case "5":
        console.log("saturday");
        break;
    case "6":
        console.log("sunday");
        break;
    default:
        console.log("No such a week number");

}




console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");





const prompt=require("prompt-sync")();


let a=prompt("enter the first number : ");
let b=prompt("enter the second number : ");

const c=prompt("choose the operator" + "+,-,*,/,% : ");

switch (c)
{
    case "+":
        let addition=a+b;
        console.log(addition);
        break;
    case "-":
        let substacrtion=a-b;
        console.log(substacrtion);
        break;
    case "*":
        let multiplication=a*b;
        console.log(multiplication);
        break;
    case "/":
        let devission=a/b;
        console.log(devission);
        break;
    case "%":
        let modulus=a%b;
        console.log(modulus);
        break;
    default:
        console.log("invalid statement");

}


console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");


let num = 3;
console.log(num++); // ?
console.log(++num); // ?
console.log(num);   // ?

let count = 1; // Start at 1

while (count <= 5) {  // Run while count is 5 or less
    console.log("Number:", count);
    let number = count++;  // Increase count by 1 each time
}




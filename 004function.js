function guru(name)
{
    console.log("gururaj " + name);
}

guru("nam");

// this is a fuction decleration


const gk=function(name)
{
    console.log("gururaj " + name);
};

gk("kondaguli");


console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");




const prompt=require("prompt-sync")();
let j=prompt("Enter a number ");
const greet=function(i)
{

    if(i%2==0)
    {
        console.log(i + "is :" + "Even");
    }
    else
    {
        console.log(i + "is :" + "Odd");
    }
}


greet(j);

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");

const prompt = require("prompt-sync");
let j = prompt("Enter a number");

// Convert j to a number using `parseInt` or `Number`
function greet(i) {
    i = Number(i); // Convert to a number
    if (i % 2 == 0) {
        console.log(i + " is Even");
    } else {
        console.log(i + " is Odd");
    }
}

greet(j);

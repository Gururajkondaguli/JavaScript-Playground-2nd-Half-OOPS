const prompt=require("prompt-sync")();

let a=prompt("Enter a number a ");
let b=prompt("Enter a number b ");


const add = (a,b) =>
{
    return a+b;
}

console.log(add(1,9));

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");



function fullName(firstName, lastName) {
    return firstName + " " + lastName;
}

const name=fullName("John", "Doe");
console.log(name);
// const prompt=require("prompt-sync")()
//
// let a=parseInt(prompt("Enter the size of array : "));
//
// let ar=new Array(a);
//
// for(i=0;i<a;i++)
// {
//     a[i]=prompt("Enter array Elements : ");
// }
//
//
// let sum=0;
// for(i=0;i<a;i++)
// {
//
//     sum+=a[i+1];
//
// }
// console.log(sum);
//
//
// console.log("--------------------------------------------------------------");
// console.log("--------------------------------------------------------------");




const prompt = require("prompt-sync")();

// Take input for the size of the array
let a = parseInt(prompt("Enter the size of array: "));

// Create an array of the specified size
let ar = new Array(a);

// Take input for each element of the array
for (let i = 0; i < a; i++) {
    ar[i] = parseInt(prompt("Enter array element: "));
}

// Initialize sum variable
let sum = 0;

// Calculate the sum of the array elements
for (let i = 0; i < a; i++) {
    sum += ar[i];
}

// Output the sum of the array elements
console.log("Sum of the array elements is:", sum);



console.log("--------------------------------------------------------------");
console.log("--------------------------------------------------------------");




const prompt=require("prompt-sync")();
let a=parseInt(prompt("Enter the size of array: "));

let ar=new ar[a];
for (let i = 0; i < a; i++) {
    ar[i] = parseInt(prompt("Enter array element: "));
}

console.log(ar[i]);

// for (let i = 0; i < a; i++) {
//     console.log(ar[i]);
// }







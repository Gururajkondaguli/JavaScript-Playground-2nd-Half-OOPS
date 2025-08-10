let guru =
    {
    name:"siddu",
    age:25,
    greet:function()
    {
        console.log("hi I am guru" +  " " + this.name);
    }

}

console.log(guru.name);
console.log(guru.age);

guru.greet();


console.log("------------------------------------------------------------");
console.log("------------------------------------------------------------");
console.log("------------------------------------------------------------");


// let guru = {
//     name: "siddu",  // name should be a string
//     age: 25,
//     greet: function() {
//         console.log("hi I am guru " + this.name);  // greet method works fine now
//     }
// }
//
// console.log(guru.name);
// console.log(guru.age);
//
// guru.greet();

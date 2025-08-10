function car(callback)
{
    console.log("Hi I am A car wait");



    setTimeout(()=>
    {

        callback;
        console.log("Hi I am a carghost");


    },8000)

}


console.log("------------------------------------------------------------------------");
console.log("------------------------------------------------------------------------");
function bike(callback3)
{
    console.log("Hi I am a bike.................");

    callback3;
}

function lorry(callback2)
{
    console.log("Hi I am a lorry");

    callback2();

    setTimeout(()=>
    {
        console.log("Hi I am a lorry");
    },10000);


};

console.log("------------------------------------------------------------------------");
console.log("------------------------------------------------------------------------");

lorry (() =>(car(bike())));

let object
    = {
    name:"guru",
    age:35,

}

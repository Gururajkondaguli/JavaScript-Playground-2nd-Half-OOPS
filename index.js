let a=5;
var b = 6;
const c=7;

console.log(a);
console.log(b);
console.log(c);


console.log("-------------------------------------------");
console.log("-------------------------------------------");




function testvar()
{
    if(true)
    {
        var a=5;   //we can access this from both inside scope and from outside the scope
        console.log(a);
    }
    console.log(a);


}
testvar();

console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");

function testlet()
{
    if(true)
    {
        let b=6;  //we can access this from only inside scope and not from outside the scope
        console.log(b);

    }

    console.log(b);  //gives error


}
testlet();


console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");

function testconst()
{
    if(true)
    {
        let c=7;//we can access this from only inside scope and not from outside the scope
        console.log(c);

    }
    console.log(c);  //gives error



}
testconst();


console.log("-------------------------------------------");
console.log("-------------------------------------------");



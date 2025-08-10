function testvar()          //define the function
{
    if(true)
    {
        var a=5;   //we can access this from both inside scope and from outside the scope
        console.log(a);
    }
    console.log(a);


}
testvar();              //this is function call




function testlet()                  //define the function
{
    if(true)
    {
        let b=6;  //we can access this from only inside scope and not from outside the scope
        console.log(b);

    }

    // console.log(b);  //gives error


}
testlet();          //this is function call



function testconst()                    //define the function
{
    if(true)
    {
        let c=7;//we can access this from only inside scope and not from outside the scope
        console.log(c);

    }
    // console.log(c);  //gives error



}
testconst();            //this is function call



console.log("----------------------------------------------------------------------------------");
console.log("----------------------------------------------------------------------------------");
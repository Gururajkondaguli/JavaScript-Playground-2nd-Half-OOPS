/*function guru(name,age)
{
    this.name=name;
    this.age=age;
}

let pk=new guru("guru",25);
console.log(pk);
console.log(pk.name);
console.log(pk.age);*/


function guru(name,age)
{
    this.name=name;
    this.age=age;

    this.greet=function()
    {
            return `${this.name,this.age}`;
    }
}

let pk=new guru("guru",25);
console.log(pk);
console.log(pk.name);
console.log(pk.age);
console.log(pk.greet);




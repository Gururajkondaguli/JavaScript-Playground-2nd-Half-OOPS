class Animal
{
    constructor(name,colour)
    {
        this.name=name;
        this.colour=colour;
    }

    beat()
    {
        console.log(`${this.name} is beating`)
    }


}

class Monkey extends Animal
{
    bite(not)
    {
        console.log(`${this.name} is biting`)
    }
}

let a=new Monkey("Dog","barking");
console.log(a.bite());



let m=new Monkey("Dog","barking");
console.log(m.bite());

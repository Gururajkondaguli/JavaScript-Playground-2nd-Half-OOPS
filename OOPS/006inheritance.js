class Animal
{
    constructor(name,bark)
    {
        this.name=name;
        this.bark=bark;
    }

    run ()
    {
        console.log(this.name + "   is running");
    }

    shout ()
    {
        console.log(this.name + "   is shouting");
    }

}



class Monkey extends Animal
{
    eat()
    {
            console.log(this.name + "   is eating");
    }
}

let ani=new Animal("Dog","barking");
console.log(ani.shout());

let mny=new Monkey("Monkey","jumping");
console.log(mny.eat());





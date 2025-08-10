function Person(name, age) {
    this.name = name;
    this.age = age;
    this.greet = function() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}

let person1 = new Person("John", 30);
let person2 = new Person("Jane", 25);

console.log(person1.greet());
console.log(person2.greet());




console.log("------------------------------------------------------------------------------");





class College
{
    constructor(name, location)
    {
        this.name = name;
        this.location = location;
    }

    greet() {
        return `${this.name} ` + `${this.location}`;
    }
}

let College1 = new College("Abhyudaya", "Muddebihal");

console.log(College1);
console.log(College1.name);
console.log(College1.location);
console.log(College1.greet());



console.log("----------------------------------------------------------------------")

class Carshowroom
{
    constructor(colour,version)
    {
        this.colour=colour;
        this.version=version;
    }
}

let Carshowroom1=new Carshowroom("blue",3.5);
console.log(Carshowroom1);
console.log(Carshowroom1.colour);
console.log(Carshowroom1.version);


console.log("------------------------------------------------------------------------")

class Siddhart
{
    constructor(mobileNo,digits)
    {
        this.mobileNo = mobileNo;
        this.digits = digits;
    }
}


let Siddhath1=new Siddhart(8861445434,10);

console.log(Siddhath1);
console.log(Siddhath1.mobileNo);
console.log(Siddhath1.digits);
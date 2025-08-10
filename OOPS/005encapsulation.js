class detail {
    constructor(name, age) {
        let privateAge = age;
        this.name = name;


        this.getAge = function ()
        {
            return privateAge;
        }

    }
}

let guru=new detail("siddharth",2);
console.log(guru.name);        // Output: siddharth
console.log(guru.getAge());    // Output: 2
console.log(guru.privateAge);  // Output: undefined (Cannot access privateAge directly)


console.log("------------------------------------------------------------------------------------------");

/*
class Gururaj
{
    constructor(name,age)
    {
        this.name=name;

        let privateAge=age;

        this.getAge=function()
        {
            return privateAge
        }
    }
}


let gk=new Gururaj("abhyudaya",211);
console.log(gk.privateAge);     //can't access

console.log(gk.getAge());         //using this only you can access

*/

console.log("------------------------------------------------------------------------------------------");

/*function Gururaj(name,age)
{

        this.name=name;

        let privateAge=age;

        this.getAge=function()
        {
            return privateAge
        }

}


let gk=new Gururaj("abhyudaya",211);
console.log(gk.privateAge);     //can't access

console.log(gk.getAge());         //using this only you can access*/







console.log("------------------------------------------------------------------------------------------");


/*function encpsulation(name,age,jet)
{

    let privateJet=jet;
    this.name=name;
    this.age=age;

    this.getJet=function()
    {
        return privateJet;
    }

}

let pk=new encpsulation("gururaj",20,"KF")
console.log(pk.prvateJet);
console.log(pk.getJet())
console.log(pk.age)*/



console.log("------------------------------------------------------------------------------------------");
/*function gururaj(name,colour,brand,parshu)
{
    this.name=name;
    let privateColour=colour;
    let privateBrand=brand;
    let privateParshu=parshu;


    this.getColour=function()
    {
        return privateColour;


    }

    this.getBrand=function()
    {
        return privateBrand;
    }

    this.getParshu=function()
    {
        return privateParshu;
    }

}


let ak47=new gururaj("siddharth","black","Cococola","attu123");



console.log(ak47);
console.log(ak47.name)
console.log(ak47.privateParshu);
console.log(ak47.privateBrand);
console.log(ak47.privateColour);

console.log(ak47.getColour());
console.log(ak47.getParshu());
console.log(ak47.getBrand());*/

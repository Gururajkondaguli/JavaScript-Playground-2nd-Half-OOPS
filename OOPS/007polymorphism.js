class Shape
{
    constructor(name,colour)
    {
        this.name = name;
        this.colour = colour;
    }
    draw()
    {
        console.log(this.colour,this.name + "this is in a round shape");
    }
}


class Circle extends Shape
{

    draw()
    {
        console.log(this.colour,this.name + " this is a in cicle shape");
    }
}


/*class Rectangle extends Shape
{
    draw()
    {
        console.log(this.colour,this.name +" this is a Rectangle shape");
    }
}

class Square extends Shape
{
    draw()
    {
        console.log(this.colour,this.name + "this is a Square shape");
    }
}*/


let S=new Shape("Tajmahal","white");
let c=new Circle("Golgumbaz","blacks");
/*let r=new Rectangle();
let s=new Square();*/


console.log(S.draw());
console.log(c.draw());

/*console.log(r.draw());
console.log(s.draw());*/
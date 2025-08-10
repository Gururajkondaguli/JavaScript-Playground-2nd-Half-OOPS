let object
    ={
    name:"square",
    colour:"green",
    sides:4,
    sidet:3,


    rectangle:function round()
    {
        console.log("Hi bro I am a square I have a side of " + this.sides);
    },


    triangle:function round()
    {
        console.log("Hi bro I am a triangle" + this.sidet);
    }

}






console.log(object.rectangle(),object.triangle());


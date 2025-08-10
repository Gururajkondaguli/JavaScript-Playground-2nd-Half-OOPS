class Car
{
    constructor(name,model)
    {
        this.name = name;
        this.model = model;
        this.enginestatus="off";
    }



    startengine()
    {
        if (this.enginestatus === `off`)
        {
            console.log(this.name, this.model + " enginestatus is off");
            this.enginestatus !== `off`;
        } else
        {
            console.log(this.name, this.model + " enginestatus is already on");
        }
    }


  /*      stopengine()
        {
            if (this.enginestatus === `off`)
            {
                console.log(this.name, this.model + " enginestatus is off");
                this.enginestatus = `on`;
            } else
            {
                console.log(this.name, this.model + " enginestatus is already on");
            }
        }

        checkenginestatus()
        {
            console.log(`${this.brand} ${this.model} engine is currently ${this._engineStatus}.`);
        }*/




}


let myCar = new Car("Toyota", "Corolla");
  // Output: Toyota Corolla enginestatus is already on


myCar.startengine()
/*myCar.stopengine()
myCar.checkenginestatus("on")*/





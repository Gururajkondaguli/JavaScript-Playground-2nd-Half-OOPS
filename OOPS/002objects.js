/*let guru={
    name:"gururaj",
    age:30
}





console.log(guru.name);
console.log(guru.age);









let person = {
    name: 'Alice',
    age: 25
};

// Adding a new property
person.city = 'New York';

console.log(person);
// Output: { name: 'Alice', age: 25, city: 'New York' }





let person = {
    name: 'Alice',
    age: 25
};

// Add a new property
person.city = 'New York';

// Update an existing property
person.age = 26;

// Delete a property
delete person.name;

console.log(person);
// Output: { age: 26, city: 'New York' }*/






function gururaj(name, age)
{

    this.name=name;
    this.age=25
    this.greet()=function ()
    {
     return `${name} is ${this.age} years old.`;
    }
}


console.log(gururaj)



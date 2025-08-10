// Destructuring
// Destructuring is a way to quickly extract values from arrays or objects and assign them to variables.

//Here, instead of writing fruits[0] or fruits[1], we directly assign them to first and second.

const a=["guru","siddu","suvarna"]
const [d,c]=a;
console.log(d);
console.log(c);     //for arrays

const detail={name:"guru",age:21,lastname:"kondaguli"};
const {name,age,lastname}=detail;
console.log(name);
console.log(age);
console.log(lastname);          //for objects
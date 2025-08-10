// Spread Operator (...)
// The spread operator (...) is used to expand elements of an array or object.
//
// 👉 For Arrays (Copying & Merging):
 //...nums spreads the values of nums into newNums.

const name=["guru","siddu","suvarna"];
const guru1=[...name,"guru","siddu"];
console.log(guru1);     //for arrays



// For Objects (Copying & Merging):
//...user copies the existing properties, and we add a new one (city).

const name1={fname:"hanamanth",lastname:"kondaguli"};
const guru2={name:"gururaj",...name1};
console.log(guru2);     //for objects





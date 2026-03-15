// there are two ways to create an object in javascript
// 1. Object literal syntax
// 2. Object constructor syntax
const obj={name:"pawan kalyan",age:50,profession:"actor"}; // Object literal syntax

const obj2=new Object({name:"chiranjeevi",age:67,profession:"actor"}); // Object constructor syntax

console.log(typeof obj); // object
console.log(typeof obj2); // object

// if i want to include a symbol then i have to use brackets [] for the key
const obj3={name:"nagababu",age:60,profession:"actor",[Symbol("id")]:12345}; // Object literal syntax with symbol key  

// accessing object properties
console.log(obj3.age);
console.log(obj3['name']);
//console.log(obj3."name"); // this will give an error because we cannot use dot notation with string literals
console.log(obj3[Symbol("id")]); // this will give undefined because we cannot access symbol keys like this
console.log(obj3[Object.getOwnPropertySymbols(obj3)[0]]); // this will give the value of the symbol key
console.log(obj3[Object.getOwnPropertySymbols(obj3)[0]].toString()); // this will give the string representation of the symbol key


//freezing an object
Object.freeze(obj3); // this will make the object immutable, i.e., we cannot add, delete or modify properties of the object


// checking if an object is frozen
console.log(Object.isFrozen(obj3)); // true

// functions in objects
const obj4={
    name:"ramcharan",
    age:37,
    profession:"actor",
    greet:function(){ // function expression
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    },
    getProfession:()=>{ // arrow function
        return this.profession; // this will not work because arrow functions do not have their own this context
    }
};

console.log(obj4.greet);// [Function: greet]
console.log(obj4.greet()); // Hello, my name is ramcharan and I am 37 years old.




const o={}
o.firstName="balu";
o.secondName="raju"
console.log(o);////prints the object having firstName and lastName as properties

//when we want to merge two objects we have 2 concepts i.e 1) spread as you did in arrays 2) assign function 

const obj5={...o,...obj}


///want to check whether the property exist or not 
o.hasOwnProperty("firstName"); //-> boolean returns

// if i want to have all the keys into an array from the object 

Object.keys(o);

// same for values 

Object.values(o);

//if we want key and value as array into array then use entry

Object.entries(o) // will return [[firstName,balu],[secondName,raju]]

// we can access the nested object using normal index based or . based


/*


++++++++++++++++++++object destructuring +++++++++++

Object destructuring in JavaScript is a concise way to extract values from objects and assign them to variables.
 const obj={firstName:"balu",age:45}
    const {firstName,age}=obj  

    so that we can use directly firstName and age without specifying the obj
    
*/
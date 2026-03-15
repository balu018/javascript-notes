/*
1. What is a Prototype in JavaScript?
In JavaScript, everything is an object, and every object has an internal link to another object called its prototype. This prototype object can also have a prototype, and so on—this is called the prototype chain.


const obj = {};
console.log(obj.__proto__); // Points to Object.prototype
So when you try to access a property on obj:

JavaScript first looks in obj.

If not found, it looks in obj.__proto__.

This continues up the prototype chain until it reaches null.

✅ 2. Understanding __proto__ vs prototype
Feature	__proto__	prototype
Belongs to	Instance	Constructor Function
Purpose	Access the prototype chain	Used when creating new instances
Example	obj.__proto__	ConstructorFn.prototype


function Person(name) {
    this.name = name;
}
const p1 = new Person("Raju");

console.log(p1.__proto__ === Person.prototype); // true
✅ 3. How prototype Works in Functions
When you define a function in JavaScript, it automatically gets a prototype property (an object) which is used when you create objects using new.

js
Copy
Edit
function Person(name) {
    this.name = name;
}
Person.prototype.greet = function () {
    console.log("Hello " + this.name);
};

const p1 = new Person("Bala");
p1.greet(); // Hello Bala
👉 Here, greet() is not copied into every p1, p2, etc. Instead, all instances share the same greet() from Person.prototype.

✅ 4. Constructor Functions and Prototype Chain

function Car(make) {
    this.make = make;
}

Car.prototype.drive = function () {
    console.log(`${this.make} is driving`);
};

const c1 = new Car("Toyota");
c1.drive(); // Toyota is driving

console.log(c1.__proto__ === Car.prototype); // true
✅ 5. Modifying Built-In Prototypes (⚠️ Avoid in production)
You can extend JavaScript's built-in types:

js
Copy
Edit
Array.prototype.last = function () {
    return this[this.length - 1];
};

const nums = [1, 2, 3];
console.log(nums.last()); // 3
⚠️ Don't modify built-in prototypes in production code—it can cause conflicts with other libraries or future JS versions.

✅ 6. Prototypal Inheritance (Manual)
js
Copy
Edit
const animal = {
    eats: true,
    walk() {
        console.log("Animal walks");
    }
};

const rabbit = {
    jumps: true,
    __proto__: animal
};

rabbit.walk(); // Animal walks
Here rabbit inherits from animal via __proto__.

✅ 7. Object.create() — Modern Inheritance

const animal = {
    eats: true
};

const dog = Object.create(animal);
dog.bark = true;

console.log(dog.eats); // true (inherited)
console.log(dog.bark); // true (own)
This is cleaner than using __proto__.

✅ 8. Class Syntax (Under the Hood Still Uses Prototype)
js
Copy
Edit
class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`Hi, I am ${this.name}`);
    }
}

const p = new Person("Raju");
p.greet();
Internally:

js
Copy
Edit
Person.prototype.greet = function() {...}
Even class methods are stored on prototype.

✅ 9. Advanced: Prototype Chain Traversal
js
Copy
Edit
let obj = {
    a: 1
};

let obj2 = Object.create(obj);
obj2.b = 2;

let obj3 = Object.create(obj2);
obj3.c = 3;

console.log(obj3.a); // 1
console.log(obj3.b); // 2
console.log(obj3.c); // 3

// Traverse the whole chain
let current = obj3;
while (current) {
    console.log(current);
    current = Object.getPrototypeOf(current);
}
✅ 10. Real-World Use Case
Avoiding Code Duplication
Imagine you're writing a UI component system.

js
Copy
Edit
function Button(label) {
    this.label = label;
}

Button.prototype.render = function () {
    console.log(`Rendering ${this.label} button`);
};

const saveBtn = new Button("Save");
const cancelBtn = new Button("Cancel");

saveBtn.render(); // Rendering Save button
cancelBtn.render(); // Rendering Cancel button
If you didn’t use prototypes, render() would be created again and again for each object—wasting memory.

✅ 11. Interview-Level Tricky Points
Q: What happens if you overwrite the prototype?
js
Copy
Edit
function User() {}
User.prototype = {
    login() {
        return "Logged in";
    }
};

const u = new User();
console.log(u.login()); // Logged in
BUT: You lose the default constructor property:

js
Copy
Edit
console.log(u.constructor); // NOT User, it's Object
✅ Fix it like this:

js
Copy
Edit
User.prototype = {
    constructor: User,
    login() { return "Logged in"; }
};
✅ 12. Arrow Functions in Prototype (Wrong Use Case)
js
Copy
Edit
function Person(name) {
    this.name = name;
}

Person.prototype.sayHi = () => {
    console.log("Hi " + this.name); // 'this' is not bound to the object!
};

const p = new Person("Bala");
p.sayHi(); // Hi undefined ❌
🛠 Use regular functions for methods in the prototype.




*/
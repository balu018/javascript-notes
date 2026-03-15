/*

🔰 1. What is OOP?
OOP is a programming paradigm where we structure our code into objects that represent real-world entities.

Key concepts:

Encapsulation: Grouping data and functions together.

Abstraction: Hiding complexity.

Inheritance: Sharing behavior between objects.

Polymorphism: Same method behaves differently in different objects.

🧱 2. Creating Objects (Basic)
➤ Using Object Literals:
js
Copy
Edit
const person = {
  name: "Raju",
  age: 25,
  greet: function () {
    console.log("Hello " + this.name);
  },
};

person.greet(); // Hello Raju
🧰 3. Constructor Functions
Before ES6 classes, this was used to create multiple objects.


function Person(name, age) {
  this.name = name;
  this.age = age;
  this.greet = function () {
    console.log("Hi, I am " + this.name);
  };
}

const p1 = new Person("Bala", 23);
p1.greet(); // Hi, I am Bala
🧬 4. Prototypes (Reusability)
In JavaScript, every function has a prototype property.

js
Copy
Edit
Person.prototype.sayBye = function () {
  console.log(this.name + " says bye");
};

p1.sayBye(); // Bala says bye
This helps share methods across instances, saving memory.

🎓 5. ES6 Classes (Modern OOP)
➤ Creating a Class:
js
Copy
Edit
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

const dog = new Animal("Dog");
dog.speak(); // Dog makes a sound
🧬 6. Inheritance
➤ Using extends keyword:
js
Copy
Edit
class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks`);
  }
}

const d = new Dog("Tommy");
d.speak(); // Tommy barks
You can also use super() to call the parent constructor:

js
Copy
Edit
class Cat extends Animal {
  constructor(name, color) {
    super(name); // call parent class constructor
    this.color = color;
  }

  speak() {
    console.log(`${this.name} meows and is ${this.color}`);
  }
}
🔐 7. Encapsulation
Use private fields with # to hide data:

js
Copy
Edit
class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount > 0) this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount();
acc.deposit(1000);
console.log(acc.getBalance()); // 1000
// console.log(acc.#balance); ❌ Syntax Error
🔁 8. Polymorphism
Same method name behaves differently in different classes:

js
Copy
Edit
class Shape {
  area() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius * this.radius;
  }
}

const c = new Circle(5);
console.log(c.area()); // 78.5398
🧠 9. Important OOP Terms in JS
Concept	JavaScript Usage
Class	class MyClass {}
Object	const obj = new MyClass()
Constructor	constructor() method
Method	speak() in class
Inheritance	class Child extends Parent
Encapsulation	#privateProperty
Polymorphism	Method Overriding
Abstraction	Only expose necessary methods

✅ 10. Best Practices
Use class for clean and modern syntax.

Avoid duplicating functions in constructors.

Use extends for inheritance.

Use # fields for privacy (newer browsers support this).

Group related functionality in one class (encapsulation).



*/

function Person(name,age){
    this.name=name;
    this.age=age;
    this.greet=function(){
        console.log("hi , is "+this.name);
        
    }
}

const p1=new Person("bala",34);
const p2=new Person("bala",34);
console.log(p1 instanceof Person);  //right side should be a class or constructor function




const obj={
    name:"balu",
    age:34,
    welcomeMessage:function(){
        //console.log(`${this.name} good evening!!!`); // here this keyword refers to current object i.e obj 
        //console.log(obj);
        
    }
}

//console.log(obj);
//console.log(this);// here this refers to global obj that is {} 

// but if we run the same code in browser then the global obj is window coz js earlier ran in browsers

function chai() {
    let username="balu"
    //console.log(this.username); //  gives undefined 
    //console.log(this); // gives some set of properties like global.....
    
}
//chai();


//  +++++++++++++++++++++++++ ARROW FUNCTIONS ++++++++++++++++++++++
const addTwo=function(num1,num2){
    return num1+num2;
}

// note : if we use curly braces {} then we have to use return keyword else if we use () then no need to use return keyword

const addThree=(num1,num2,num3)=>(num1+num2+num3); // called implicit return 

const obj1=()=>({name:"balu",age:23})// object should be wrapped in paranthesis or we can use {}


// note : in  normal functions we can use this keyword but in arrow functions we cannot use arrow functions 

const obj3 = {
  name: "Raju",
  greet: () => {
    console.log("Hello, " + this.name);
  }
};

obj.greet();  // Hello, undefined 

//this in arrow functions
//Arrow functions do not have their own this.

//They inherit this from their parent (lexical scope) — the scope in which they were defined.


// ++++++++++++++++++++++++++++++++ IMMEDIATELY INVOKED FUNCTIONS +++++++++++++++++++++++++

//  An IIFE (Immediately Invoked Function Expression) is a function that runs immediately after it is defined.


// SYNTAX :
/* 
        (function () {
    // code here runs immediately
    })();

 */

// ()()   => first parenthesis indicates function declaration and 2nd indidcates funcion call


// why we use IIFE?  =>  ✅ Avoid polluting global scope
//Create private variables

//✅ Run code immediately

//✅ Used in module patterns, especially before let, const, and import/export existed.


//Wrapping the function in () makes it an expression.

//Adding () after it invokes it immediately.
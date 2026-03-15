let string="33";
let number=Number(string);

let a="balu";
let numberA=Number(a);

let b="33a";
let numberB=Number(b);

let c=null;
let numberC=Number(c);

let d=undefined
let numberD=Number(d);

let e=false;
let numberE=Number(e);

console.log(number); // 33
console.log(numberA); // NaN
console.log(numberB); // NaN 
console.log(numberC); // 0
console.log(numberD); // NaN
console.log(numberE); // 0



/* now convertion to boolean */

let f="balu";
let booleanF=Boolean(f);

let g=0;
let booleanG=Boolean(g);

let h=1;
let booleanH=Boolean(h);

let i=null;
let booleanI=Boolean(i);
let j=undefined;
let booleanJ=Boolean(j);

let k="";
let booleanK=Boolean(k);

let rando=78;
console.log(Boolean(rando)); // true

console.log(booleanF); // true
console.log(booleanG); // false
console.log(booleanH); // true
console.log(booleanI); // false
console.log(booleanJ); // false
console.log(booleanK); // false


let l=1;
let m=String(l);
console.log(m); // "1"
let n=true;
let o=String(n);
console.log(o); // "true"
let p=null;
let q=String(p);
console.log(q); // "null"
let r=undefined;
let s=String(r);
console.log(s); // "undefined"




//*******************************************OPERATIONS************************************************** */



let string1="balu";
let string2="kumar";
let string3=string1+string2;
console.log(string3); // "balukumar"   
// Concatenation of two strings
let string4="123";
let string5="456";
let string6=string4+string5;
console.log(string6); // "123456"
// Concatenation of two numeric strings

let string7="123";
let string8=456;
let string9=string7+string8;
console.log(string9); // "123456"
// Concatenation of a numeric string and a number
let string10="123";
let string11=456.78;
let string12=string10+string11;
console.log(string12); // "123456.78"
// Concatenation of a numeric string and a floating-point number
let string13="123";
let string14=true;
let string15=string13+string14;
console.log(string15); // "123true"
// Concatenation of a numeric string and a boolean value    
let string16="123";
let string17=null;
let string18=string16+string17;
console.log(string18); // "123null"
// Concatenation of a numeric string and null
let string19="123";
let string20=undefined;
let string21=string19+string20;
console.log(string21); // "123undefined"
// Concatenation of a numeric string and undefined
let string22="123";
let string23=string22+string22; 
console.log(string23); // "123123"
// Concatenation of a numeric string with itself

console.log(+true); // 1
console.log(+false); // 0
console.log(true++); 
console.log(false++);
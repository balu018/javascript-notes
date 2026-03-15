// In JavaScript, scopes determine the visibility and lifetime of variables. They define where variables can be accessed or modified in your code.

let a =20;
var b=28;
const c=45;
console.log(a);
console.log(b);
console.log(c);

///executes normally without any error coz these are in same scope

if(true){
    let d=23;
    const e=56;
    var f=89;

}
console.log(d);// throws error because d is declared in block scope
console.log(e); // throws error 
console.log(f); // executes successfully coz var is global scope



let vari=388;
if(true){
    let vari=8989;
}
//does not change values of the vari coz both are independet
// but if we use var then the values can be changed coz var is global scope




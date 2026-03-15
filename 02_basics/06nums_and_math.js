const num=100;

const num2=new Number(200);

console.log(typeof num2); // object

console.log(num2); // Number { 200 }

console.log(num2.valueOf()); // 200

console.log(num2.toString()); // "200"
console.log(num.toString()); // "100"

console.log(num.toFixed(2)); // "100.00"

console.log(num.toExponential(2)); // "1.00e+2"

console.log(num.toPrecision(4)); // "100.0"

console.log(Number.isInteger(num)); // true

console.log(Number.isInteger(num2)); // false

console.log(Number.isNaN(NaN)); // true

console.log(Number.isNaN(num)); // false

console.log(Number.isFinite(num)); // true
console.log(Number.isFinite(Infinity)); // false

console.log(Number.isSafeInteger(num)); // true
console.log(Number.isSafeInteger(9007199254740991)); // true
console.log(Number.isSafeInteger(9007199254740992)); // false

/* Math methods*/

console.log(Math.PI); // 3.141592653589793
console.log(Math.E); // 2.718281828459045
console.log(Math.abs(-5)); // 5
console.log(Math.min(1,2,3,4,5)) //1
console.log(Math.max(12,2,4,55,6)) //55
console.log(Math.random()) // always gives random value between 0 and 1 we can mutliply with corresponding 10 ,100 to give respective no of digits
console.log(Math.random()*10+1) // avoids o coz we introduced +1
// if we want to generate random value between range min and max then do the following

let mini=12
let maxi=22
console.log(Math.random()*(maxi-mini+1)+mini)


console.log(Math.round(5.6))//6
console.log(Math.round(5.4))//5   rounds off to rearest value either ceil or floor

console.log(Math.floor(3.4))// 3
console.log(Math.ceil(3.4))//4





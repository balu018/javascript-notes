const name='balu';
const anotherName='raju';
console.log("my first name is " + name + " and my last name is " + anotherName); // my first name is balu and my last name is raju

const age=22;
console.log(`my name is ${name} and my age is ${age}`); //  this is called string interpolation using backticks

const stringObj=new String('raju');
console.log(stringObj); // [String: 'raju'] - this is a string object, not a primitive string
console.log(typeof stringObj); // object - this is an object type


/*  string methods */
const str='balu';
console.log(str.length); // 4 - length of the string
console.log(str.toUpperCase()); // BALU - converts the string to uppercase
console.log(str.toLowerCase()); // balu - converts the string to lowercase
console.log(str.charAt(0)); // b - returns the character at index 0
console.log(str.indexOf('a')); // 1 - returns the index of the first occurrence of 'a'
console.log(str.lastIndexOf('a')); // 1 - returns the index of the last occurrence of 'a'
console.log(str.includes('a')); // true - checks if 'a' is present in the string
console.log(str.startsWith('b')); // true - checks if the string starts with 'b'
console.log(str.endsWith('u')); // true - checks if the string ends with 'u'
console.log(str.slice(1, 3)); // al - extracts a section of the string from index 1 to 3 (not inclusive)
console.log(str.substring(1, 3)); // al - extracts a section of the string from index 1 to 3 (not inclusive)
console.log(str.split('')); // [ 'b', 'a', 'l', 'u' ] - splits the string into an array of characters
console.log(str.split('a')); // [ 'b', 'lu' ] - splits the string into an array using 'a' as the delimiter
console.log(str.replace('a', 'o')); // bolu - replaces the first occurrence of 'a' with 'o'
console.log(str.replace(/a/g, 'o')); // bolu - replaces all occurrences of 'a' with 'o' using a regular expression
console.log(str.trim()); // balu - removes whitespace from both ends of the string
console.log(str.trimStart()); // balu - removes whitespace from the start of the string
console.log(str.trimEnd()); // balu - removes whitespace from the end of the string
console.log(str.padStart(6, 'x')); // xxalu - pads the string with 'x' at the start to make it 6 characters long
console.log(str.padEnd(6, 'x')); // baluxx - pads the string with 'x' at the end to make it 6 characters long
console.log(str.repeat(3)); // balubalubalu - repeats the string 3 times
console.log(str.match(/a/g)); // [ 'a' ] - returns an array of matches for 'a' using a regular expression
console.log(str.match(/a/)); // [ 'a', index: 1, input: 'balu', groups: undefined ] - returns the first match for 'a' with additional info
console.log(str.search(/a/)); // 1 - returns the index of the first match for 'a'
console.log(str.localeCompare('balu')); // 0 - compares two strings and returns 0 if they are equal
console.log(str.localeCompare('balu', 'en', { sensitivity: 'base' })); // 0 - compares two strings with locale and sensitivity options
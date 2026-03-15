const arr=[1,2,3,4,5];   // Array literal syntax

const arr2=new Array(6,7,8,9,10); // array constructor syntax and also one catch that it creates size of array when we pass 1 argument

console.log(typeof arr); // object
console.log(typeof arr2); // object


console.log(arr.length);// 5
console.log(arr.includes(3));
console.log(arr.indexOf(6)); // -1 because 6 is not in the array
console.log(arr.indexOf(3)); // 2 because 3 is at index 2

console.log(arr.lastIndexOf(3)); // 2 because 3 is at index 2
console.log(arr.lastIndexOf(6)); // -1 because 6 is not in the

// difference between slice and splice
console.log(arr.slice(1, 3)); // [2, 3] - returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included)
console.log(arr); // [1, 2, 3, 4, 5]
console.log(arr.splice(1, 3)); // [2, 3, 4] - changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
console.log(arr); // [1, 5] - original array is modified    
// and also the  range of slice is not inclusive of end index but in splice it is inclusive of start and end index

console.log(arr.join());// joins the elements separated by commas like 1,2,3,4 and the datatype is String


console.log(arr.unshift(9)); //[9,1,2,3,4,5]  inserts the element at first position and shifts the remaining element to right side
console.log(arr.shift());// shifts the elements to left side of the array

console.log(arr.push(3)); // adds the element at last postion

console.log(arr.pop());// deletes the element from the last position in the array


/* ++++++++++++++++++++++++++++++++++++++++++ ARRAYS PART 2 +++++++++++++++++++++++++++++++++++++++++ */


const heroes=["pawan kalyan","chiranjeevi","nagababu","ramcharan","alluarjun"];
const superheroes=["spiderman","batman","superman","ironman","hulk"];
// concat method
const allHeroes=heroes.concat(superheroes); // combines two arrays and returns a new array
console.log(allHeroes); // ["pawan kalyan", "chiranjeevi", "nagababu", "ramcharan", "alluarjun", "spiderman", "batman", "superman", "ironman", "hulk"]

// spread operator
const allHeroes2=[...heroes,...superheroes]; // combines two arrays and returns a new array and also we can add more lists at a time

console.log(allHeroes2); // ["pawan kalyan", "chiranjeevi", "nagababu", "ramcharan", "alluarjun", "spiderman", "batman", "superman", "ironman", "hulk"]

// forEach method
allHeroes2.forEach((hero, index) => {
    console.log(`${index + 1}. ${hero}`); // prints the index and hero name
})

console.log(heroes.push(superheroes)); // adds the superheroes array to the heroes array and returns the new length of the array
console.log(heroes); // ["pawan kalyan", "chiranjeevi", "nagababu", "ramcharan", "alluarjun", ["spiderman", "batman", "superman", "ironman", "hulk"]]

const jumbledArray=[1,2,3,4,[5,6,7],8,9,[10,[11,12]]];
// flat method
const flattenedArray=jumbledArray.flat(Infinity); // flattens the array to specified depth (Infinity means it will flatten all levels)
console.log(flattenedArray); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

console.log(Array.isArray(jumbledArray)); // true - checks if the variable is an array
console.log(Array.from("hello")); // ['h', 'e', 'l', 'l', 'o'] - creates an array from an iterable object (like a string)
console.log(Array.of(1, 2, 3)); // [1, 2, 3] - creates an array from a set of arguments











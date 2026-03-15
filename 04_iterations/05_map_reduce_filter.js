/*
🧠 JavaScript map(), filter(), and reduce() — Full Guide
These are higher-order array methods that do not mutate the original array. They're core to functional programming in JS.

🔹 1. map() — Transform Elements
📌 Purpose:
Creates a new array by transforming each element.

✅ Syntax:
js
Copy
Edit
const newArr = arr.map((element, index, array) => {
  // return modified value
});
🧪 Example:
js
Copy
Edit
const nums = [1, 2, 3];
const squares = nums.map(n => n * n);
console.log(squares); // [1, 4, 9]
🧠 Real-World Use:
Format API data:

js
Copy
Edit
const users = [{ name: "Raju" }, { name: "Bala" }];
const names = users.map(u => u.name.toUpperCase());
// ["RAJU", "BALA"]
🔹 2. filter() — Pick Certain Elements
📌 Purpose:
Creates a new array with elements that pass a test.

✅ Syntax:
js
Copy
Edit
const filtered = arr.filter((element, index, array) => {
  return condition; // true = keep, false = skip
});
🧪 Example:
js
Copy
Edit
const nums = [1, 2, 3, 4, 5];
const even = nums.filter(n => n % 2 === 0);
console.log(even); // [2, 4]
🧠 Real-World Use:
Remove falsy values:

js
Copy
Edit
const data = [0, "", null, "text", undefined];
const clean = data.filter(Boolean); // ["text"]
🔹 3. reduce() — Convert to a Single Value
📌 Purpose:
Reduces the array to a single value (sum, object, array, etc.)

✅ Syntax:
js
Copy
Edit
const result = arr.reduce((accumulator, currentValue, index, array) => {
  return updatedAccumulator;
}, initialValue);
🧪 Example: Sum of Array
js
Copy
Edit
const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 10
🚀 Advanced and Real-World Examples
✅ Use Case 1: Count frequency of items (reduce)
js
Copy
Edit
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana'];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);
// { apple: 2, banana: 2, orange: 1 }
✅ Use Case 2: Chained map + filter
js
Copy
Edit
const nums = [1, 2, 3, 4, 5];

const result = nums
  .map(n => n * 2)         // [2, 4, 6, 8, 10]
  .filter(n => n > 5);     // [6, 8, 10]
✅ Use Case 3: Group by property (advanced reduce)
js
Copy
Edit
const people = [
  { name: "Alice", gender: "F" },
  { name: "Bob", gender: "M" },
  { name: "Carol", gender: "F" }
];

const grouped = people.reduce((acc, person) => {
  const key = person.gender;
  if (!acc[key]) acc[key] = [];
  acc[key].push(person);
  return acc;
}, {});

console.log(grouped);
// {
//   F: [{...}, {...}],
//   M: [{...}]
// }
✅ Use Case 4: reduce() to flatten nested arrays
js
Copy
Edit
const nested = [[1, 2], [3, 4], [5]];

const flat = nested.reduce((acc, curr) => acc.concat(curr), []);
console.log(flat); // [1, 2, 3, 4, 5]
Or use .flat() (ES2019+):

js
Copy
Edit
nested.flat(); // [1, 2, 3, 4, 5]
✅ Use Case 5: Index array by key (e.g., by ID)
js
Copy
Edit
const users = [
  { id: 101, name: "Raju" },
  { id: 102, name: "Bala" }
];

const byId = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});

console.log(byId[101]); // { id: 101, name: 'Raju' }
⚠️ Common Mistakes
Mistake	Why It’s Wrong	Fix
Forgetting to return in map()	Returns undefined elements	Use return in callback
Using map() instead of forEach()	map() returns new array; forEach() does not	Use appropriately
Not providing initial value to reduce()	Can crash on empty arrays	Always provide initialValue

💡 Industry Tricks
✅ 1. filter(Boolean) to clean up array
js
Copy
Edit
const dirty = [0, "", null, "hello", false];
const clean = dirty.filter(Boolean); // ["hello"]
✅ 2. Combine map() and join() for formatting
js
Copy
Edit
const names = ["raju", "bala"];
console.log(names.map(n => n.toUpperCase()).join(", ")); // RAJU, BALA
✅ 3. reduce() to clone and modify objects
js
Copy
Edit
const obj = { a: 1, b: 2 };

const updated = Object.entries(obj).reduce((acc, [key, val]) => {
  acc[key] = val * 10;
  return acc;
}, {});

console.log(updated); // { a: 10, b: 20 }
✅ Summary Table
Method	Use Case	Returns	Mutates Original?
map()	Transform each item	New array	❌ No
filter()	Keep items by condition	New array	❌ No
reduce()	Accumulate to single value	Any value (array, number, object)	❌ No




*/
// for of loop

/* 
        for of is not iterable on objects only
        and iterable for all the remaining objects like maps arrays strings
*/

const arr=['balu','raju','king','bala']
for(const name of arr){
    //console.log(name);
    
}

const str="balaraju is king";
for (const index of str) {
    //console.log(index);
    
}

const map=new Map();
map.set('a',3);
map.set('b',1);
map.set('c',0);
map.set('d',0);
for (const key of map) {
    //console.log(key);  // prints the array of [key,value] by default like [ 'a', 3 ] [ 'b', 1 ]
    
}

for (const [key,value] of map) {
    console.log(`${key} :- ${value}`);  // object destructring so we can get separate key and value in the variables and prints the output a :- 3  b :- 1
    
}

////  *****note : we cannot use forof loop for  objects 






////   ++++++++++++++++++++++++++++++++  FOR IN LOOP    ++++++++++++++++++++++++++++++

/* 

        for in loop is used for objects arrays and strings except maps 

        for in loop gets the keys only not the values of the iteration understand this



*/


const myobj={
    name:"balu",
    age:"23",
    gender:"M"
}

for (const key in myobj) {
    console.log(key);// prints only the keys not the values 
    console.log(myobj[key]); // prints the values based on the keys
    
}

// same for strings and arrays it prints the index of the element

//  ***** note : for in is not iterable for maps so dont use for in in maps iterating


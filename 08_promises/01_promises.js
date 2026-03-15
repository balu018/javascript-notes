// promises is an object which describes eventual conpletion of task or may fail of an asynchronous operation and its resulting value.
/* 


        Promise States
        A promise has three states:

        State	Meaning
        pending	Initial state, neither fulfilled nor rejected
        fulfilled	Operation completed successfully
        rejected	Operation failed


*/


/// basic promise creation

let promise1=new Promise(function(resolve,reject){
    // some operations like db call, network call and crypto
    //console.log("in promise 1");
    resolve({name:"balaraju"}); // we can send the data in resolve
    
}).then(function(item){  // we can call promise1.then() or shorhand like this
    //console.log(item);
});

// promise chaining

let p2=new Promise(function(resolve,reject){
    console.log("in promise 2"); // this block runs asap of creation of promise and we are not using any resolve or reject so the promise stays in pending state forever
    // so then block never executes if we dont resolve or reject the promise in this block

    resolve();
    
}).then(function(){
    return 5;
}).catch().finally();

console.log(p2); // this will output the promise in pending coz then block is not executed now

//Promise.all([promise1,p2]); // again shows pending coz it also returns a promise it is asynchronous so right now it may not completed so dont log right away to see the results

Promise.all([p2]).then(function(){
    console.log(p2);
    
})







/* 

Nesting vs Chaining
Avoid nesting:

// ❌ Not good
doSomething().then(result => {
    doAnotherThing(result).then(final => {
        console.log(final);
    });
});
Use chaining:


// ✅ Better
doSomething()
  .then(result => doAnotherThing(result))
  .then(final => console.log(final));



  📦 9. Promise.all()
Runs multiple promises in parallel, waits for all to complete.


Promise.all([
    fetchData1(),
    fetchData2()
]).then(([res1, res2]) => {
    console.log(res1, res2);
}).catch(err => console.error("One failed:", err));





11. Async/Await (Modern Way to Use Promises)

async function getData() {
    try {
        let res = await fetch('https://api.example.com/data');
        let data = await res.json();
        console.log(data);
    } catch (err) {
        console.error("Error:", err);
    }
}





✅ Summary Cheat Sheet
Method	Description
then()	Handles success
catch()	Handles error
finally()	Runs after then or catch
Promise.all()	Waits for all promises
Promise.race()	Resolves/rejects as soon as one finishes
async/await	Modern syntax for handling promises


*/

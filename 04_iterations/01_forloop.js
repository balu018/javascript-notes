for(let i=0;i<10;i++){
    console.log(i);
    
}


for(let i=0;i<10;i++){
    if(i==5){
        console.log("5 detected");
        break;  // this statements break the iterations when the condition is met
    }
    console.log(`number is ${i}`);
    
}

for(let i=0;i<10;i++){
    if(i==5){
        console.log("5 detected");
        continue;  // this statements skips the present iterations when the condition is met
    }
    console.log(`number is ${i}`);
    
}
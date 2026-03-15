const coding=["java","c++","ruby","python"]

// for each is a higher order functions

// it is referenced using the object name 

coding.forEach(function(item,index,arr){
    //console.log(item); /// this loop takes a call back function no need to declare the funtion with name
                        // the funtion takes input nothing but the values of the object we can do anything in the funtion 
                        // the funtion can have 3 parameters like the item => value , index, array
    
})

coding.forEach((val)=>{//console.log(val);
}) // instead func we are passing arrow function 



function print(val){
    console.log(val);
    
}
coding.forEach(print)// we are just referencing the function that we created not calling the funtion

const mylist=[
    {
        filename:'balaraju',
        extension:'js'
    },
    {
        filename:'raju',
        extension:'txt'
    }
]

mylist.forEach((item)=>{
    console.log(item.filename);
    
})
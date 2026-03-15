function addTwo(num1=3,num2=9){
    return num1+num2;
}
const res=addTwo();
console.log(res);    //// when we call a function without passing arguments but the declaration consists of parameters then the output will be NaN
// if we assign values in parameter then it will become default values for the arguments in case you dont pass arguments 
// else the arguments values can be taken into consideration

//if function doesnot return anything then the datatype of the function return is undefined


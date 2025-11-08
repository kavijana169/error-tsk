// Task 1: Safe Division

try{
    let b=0
let a= 20/b

if(a=="Infinity"){
throw new Error("can not divided by zero, pls enter valid number")
}
else{
console.log(a);
}

}
catch(err){
    console.log(err.message);
}


// Task 2: Age Validation


try{
    let age=18


    if(age<18){
        throw new Error("underage",age)
    }
   else if (typeof(age)=="string") {
    throw new Error ("invalid age",age)
   } 
   else 
   {
    console.log("Access granted",age);
   }
}
catch (err){
 console.log(err.message);
 
}
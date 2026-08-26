//falsy values:----
// false,0,-0,NaN,undefined,null,BigInt 0n:----these are falsy values except them all are negative values

const array=[]
if(array.length===0){
    console.log("array is emkpty");
    
}

const empobj={}
if(Object.keys(empobj).length===0){
    console.log("emp object");
    
}

//Nullish coelascing operator (??) :null undefined
let val1;
//val1=4??6
val1=null??10
val1=undefined??15
console.log(val1);

//Ternary operator
//condition?true:false
const price=70
price>80?console.log("price is greater then 80"):console.log("price is smaller than 80");


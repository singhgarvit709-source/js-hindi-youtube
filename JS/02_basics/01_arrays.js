//ARRAY:
const myarr=[1,2,3,4,5]
const myarr1=["garvit","kritika"]
const myarr2=new Array(1,2,3,4,5)
console.log(myarr1[1]);

//ARRAY METHODS:
// myarr.push(6)
// myarr.push(7)
// myarr.pop()
myarr.unshift(7)
myarr.shift()
console.log(myarr);
console.log(myarr.includes(5))
console.log(myarr.indexOf(5));

const new_array=myarr.join()
console.log(typeof myarr);
console.log(new_array);
console.log(typeof new_array);

//SLICE AND SPLICE DIFFERENCE:
const myna1=myarr.slice(1,3)
console.log(myna1);
console.log(myarr);
const myna2=myarr.splice(1,3)
console.log(myna2);
console.log(myarr);



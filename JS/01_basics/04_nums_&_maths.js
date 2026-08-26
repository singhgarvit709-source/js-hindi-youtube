//++++++++++++++++++++++++++++++++++++NUMBERS++++++++++++++++++++++++++++++++++++++
const num=100
console.log(num);
const newnum=new Number(400)
console.log(newnum)
console.log(newnum.toString().length)
console.log(newnum.toFixed(1));

const othernum=234.6789
console.log(othernum.toPrecision(4));
 
const hundreds=1000000
console.log(hundreds.toLocaleString('en-IN'));

//++++++++++++++++++++++++++++++++++++++++MATHS+++++++++++++++++++++++++++++++++++++++

console.log(Math)
console.log(Math.abs(-9));
console.log(Math.round(4.6));
console.log(Math.ceil(4.2));
console.log(Math.floor(4.6));
console.log(Math.min(2,5,8,3,1,9));
console.log(Math.max(2,5,8,3,1,9));

console.log(Math.random());//value comes between 0 and 1
console.log(Math.floor(Math.random()*10)+1);
const min=10
const max=20
console.log(Math.floor(Math.random()*(max-min))+min)


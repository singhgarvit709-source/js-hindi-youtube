const marheros=["ironman","thor","spiderman"]
const dcheros=["batman","superman","lucifer"]
//marheros.push(dcheros)
//console.log(marheros); this puts another array as a string 
//const allheros=marheros.concat(dcheros)
//console.log(allheros);
const allheros=[...marheros,...dcheros]
console.log(allheros);

anotherarray=[1,2,[3,4,5],6,[7,[8,9],45]]
//console.log(anotherarray);
realanotherarray=anotherarray.flat(Infinity)
console.log(realanotherarray);



console.log(Array.isArray("garvit"));
console.log(Array.from("garvit"))

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2));

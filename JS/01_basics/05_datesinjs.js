//DATES:

let mydate=new Date()
//console.log(mydate.toString());
//console.log(mydate.toLocaleString());
//console.log(typeof mydate);

let mycreateddate=new Date(2026,2,16)
console.log(mycreateddate.toDateString());

let onemoredate=new Date('2026-03-16')
console.log(onemoredate.toLocaleString());

let mytimestamp=Date.now()
console.log(mytimestamp);
console.log(onemoredate.getTime());

console.log(mydate.getMonth());

//singleton //this is not a singleton object
//object.create
//BY OBJECT LITERAL:::::
const mysym=Symbol("key1")
const JSuser={
    name:"garvit",
    age:18,
    [mysym]:"key1",
    email:"garvit@google.com",
    city:"bhowali",
    isloggedin:false,
    lastlogindays:["monday","sunday"]
}
//accessing elements of object
//console.log(JSuser.email);
// console.log(JSuser["email"]);
// console.log(JSuser[mysym]);
// console.log(JSuser);

// JSuser.age=19
// console.log(JSuser.age);

// //Object.freeze(JSuser)
// JSuser.age=20
// console.log(JSuser.age);

JSuser.greeting=function(){
    console.log("hello js user");
    
}
JSuser.greetingtwo=function(){
    console.log(`hello js user,${this.name}`);
    
}
console.log(JSuser.greeting());
console.log(JSuser.greetingtwo());





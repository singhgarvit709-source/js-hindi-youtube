//singleton

//const tinderUser =new Object()
const tinderUser={}
tinderUser.id="123abc"
tinderUser.name={}
tinderUser.isloggedin=false
console.log(tinderUser);

const regularuser={
    email:"garvitgamail.com",
    fullname:{
        firstname:"garvit",
        lastname:"singh bisht"
    }
}
console.log(regularuser.fullname.lastname);

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}
//console.log(obj1,obj2)
//const obj3=Object.assign({},obj1,obj2)
const obj3={...obj1,...obj2}
console.log(obj3);

const arr=[
    {
        name:"garvit"
    },
    {
        class:"1000"
    }
]
// console.log(arr[1]);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty("isloggedin"));


const course={
    coursename:"js",
    price:"1234",
    courseinstructor:"garvit"
}
//course.courseinstructor
const {courseinstructor:instructor}=course
console.log(instructor);

//JSON API
// {
//     "name":"garvit",
//     "id":"123"
// }
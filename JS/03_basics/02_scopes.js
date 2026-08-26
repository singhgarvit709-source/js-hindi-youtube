// let a=100
// if(true){
//     let a=10
//     console.log("inner:",a);
    
// }
// console.log(a);

function one(){
    const username="garvit"
    function two(){
        const secondname="kritika"
        console.log(username);
        
    }
    //console.log(secondname)            --this will not work 
    two()
}
one()

//+++++++++++++++++++++++++INTERESTING+++++++++++++++++++++++++
addonenum(5)
function addonenum(num){
    console.log(num+1)
}
//addtwonum(6)           --this cannot be called before initializing whereas above one could
const addtwonum=function(num){
    //console.log(num +1);
    
}
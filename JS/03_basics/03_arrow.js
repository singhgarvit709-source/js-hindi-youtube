const user={
    username:"limitless",
    price:"priceless",
    welcomemessage:function(){
        console.log(`${this.username},welcome to my life`);
        console.log(this);
        
        }
}
 //user.welcomemessage()
// user.username="spectral" 
// user.welcomemessage()

//console.log(this);

// function chai(){
//     username:"fang yuan"
//     console.log(this.username);
    
// }
// chai()

// const chai=()=>{
//     username:"bo qing"
//     console.log(this);
    
// }
// chai()


//++++arrow function proper use:

// const addtwo=(num1,num2)=>{
//     return num1+num2                           //first way
// }

// const addtwo=(num1,num2)=>(num1+num2)              //second sway  this is implicit return

const addtwo=(num1,num2)=>({username:"limitless"})
console.log(addtwo(4,3));

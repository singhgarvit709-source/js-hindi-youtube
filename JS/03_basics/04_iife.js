//IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)   :-used to preven global pollution

(function chai(){
    //it is a named iife
    console.log(`DB CONNECTED`);
    
})();              //semi colon after this is necessary


( (name)=>{
    console.log(`db connected two ,${name}`);               //can be done using arrow function too
    
})("garvit");

const accountID =123
let accountEmail="garvit@gmail.com"
var accountPassword="5678"
accountCity="uttarakhand"
/*updation of variables */
//accountID="321"  THIS IS NOT ALLOWED:

accountEmail="abc@gmail.com"
acconuntPassword="765"
accountCity="uttarpradesh"

console.log(accountID);
/*prefer not to use var because of issue in block scope and funcitonal scope*/
console.table([accountID,accountPassword,accountCity,accountEmail])

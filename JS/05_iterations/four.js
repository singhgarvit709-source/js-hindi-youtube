//filter operation::
// const mynums=[1,2,3,4,5,6,7,8]
// const newnums=mynums.filter((nums)=>nums>4)
// console.log(newnums);

//maps
// const mynums=[1,2,3,4,5,6,7,8,9,10]
// const newnums=mynums.map((items)=>items*10)
//          .map((items)=>items+1)
//          .filter((items)=>items>40)
// console.log(newnums);

//reduce::
 const mynums=[1,2,3]
// const mytotal=mynums.reduce(function(acc,curvalue){
//     console.log(`accumulated value:${acc},current value:${curvalue}`);
//     return acc +curvalue
    
// },0)
// console.log(mytotal)
const mytotal=mynums.reduce((acc,curr)=>acc+curr,0)
console.log(mytotal);

const shopingcart=[
    {
        coursename:"python",
        price:398
    },
    {
        coursename:"c++",
        price:908
    },
    {
        coursename:"react",
        price:899
    }
]
const totalamount=shopingcart.reduce((acc,item)=>acc+item.price,0)
console.log(totalamount);

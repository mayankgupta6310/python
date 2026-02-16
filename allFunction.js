// // create an arrow sum function
// function sum(a,b){
//     return a+b;
// }
// let arrowsum=(a,b)=>{
//     // console.log(a+b);
//     return a+b;
// };


// // count no of vowels in the given string 
// function countVowels(str){
//     let count=0;
//      for(let char of str){
//         if(char==="a"|| char==="e"|| char==="i"||char==="o"|| char==="u"){
//             count++;
//         }
//      }
//    console.log(count);
// }


// // forEach loop
// let arr=[1,2,3,4,5];
// arr.forEach((val,idx,arr)=>{
//     console.log(val,idx,arr);
// });


// // square of all nums
// let arr1=[1,2,3,4,5]
// arr1.forEach((num)=>{
//  console.log(num*num);
// });

// // map function 
// let nums=[65,578,8875,678,567]
// nums.map((val)=>{
//     console.log(val);
// });


// // filter function which is based on conditions
// let arr2=[1,2,3,45,556,46];
//  evenArr=arr2.filter((val)=>{
//     return val %2===0;
// });
//   console.log(evenArr);


// // reduce function
// let arr4=[1,3,4,5,55];
//  let output=arr4.reduce((pre,curr)=>{
//     return pre+curr;
//  });
//  console.log(output);


// //  largest no 
//    let opt=arr4.reduce((pre,curr)=>{
//     return pre>curr ? pre: curr;
//    });
//    console.log(opt);


// //    highest marks 
// let marks=[90,98,97,89,88,78,79];
// let newArr=marks.filter((val)=>{
//     return val>=90;
// });
// console.log(newArr);


// enter a no from user 
let n=prompt("enter a no:");
let arr5=[];
for (let i=1;i<=n;i++){
    arr5[i-1]=i;
}
console.log(arr5);
let s =arr5.reduce((pre,curr)=>{
    return pre+curr;
});
console.log(s);
// factorial of a given no
let m =arr5.reduce((pre,curr)=>{
    return pre*curr;
});
console.log("factorial=",m);
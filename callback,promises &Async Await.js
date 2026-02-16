// console.log("one");
// console.log("two");

                       // // Asynchronous 
// setTimeout ( ()=> {
//     console.log("hello");
// },4000);

// console.log("three");
// console.log("four");



                         // call back nested (Hell)
// function getData(dataId,getNextData) {
//     setTimeout( () =>{
//         console.log("data",dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
// getData(1, () =>{
//     console.log("getting data2 ....");
//     getData(2,()=>{
//         console.log("getting data3 ....");
//         getData(3, () =>{
//              console.log("getting data4 ....");
//              getData(4);
//         });
//     }); 
// });





                                // promises

// let promise = new Promise((resolve,reject) =>{
//     console.log("I am a promise");
//     // resolve(123);
//     reject("some error occured");
// });


                                 // promises 
// function getData(dataId,getNextData) {
//    return new Promise((resolve,reject) => {
//     setTimeout(() =>{
//         console.log("data",dataId);
//         resolve("success");
//         if(getNextData){
//             getNextData();
//         }
//     },5000);
//    });
// }



                            // .then() and .catch() in promises
// const getPromise = () =>{
//     return new Promise ((resolve,reject) =>{
//         console.log("I am a promise ");
//         // resolve("success");
//         reject(" Network error");
//     });
// };
// let   promise = getPromise();
// promise.then( (res) =>{
//     console.log("promise fulfilled",res);
// });

                             // promise.catch( (err) =>{
//     console.log("rejected",err);
// });

// 
// function asyncFunc1(){
//     return new Promise((resolve,reject) =>{
//         setTimeout(() =>{
//             console.log("data1");
//             resolve("success");
//         },4000);
//     });
// }

// function asyncFunc2(){
//     return new Promise((resolve,reject) =>{
//         setTimeout(() =>{
//             console.log("data2");
//             resolve("success");
//         },4000);
//     });
// }

//                                  // promise chaining
// console.log("fetching data1....");
// let p1=asyncFunc1();
// p1.then((res) =>{
//     // console.log(res);
//     console.log("fetching data2....");
//     let p2 =asyncFunc2();
//     p2.then((res) =>{
//         // console.log(res);
//     });
// });
// 


// function getData(dataId,getNextData) {
//      return new Promise((resolve,reject) => {
//         setTimeout(() =>{
//             console.log("data",dataId);
//             resolve("success");
//         },1000);
//     });
// }

                            // // Simple promise chaining (beetter than callback)
// getData(1)
//     .then((res) => {
//        return getData(2);
//     })
//     .then((res) =>{
//         return getData(3);
//     })
//     .then((res) =>{
//         console.log("success");
//     });
                          // Async and Await  
// function api (){
//     return new Promise ((resolve, reject) =>{
//         setTimeout(() =>{
//             console.log("weather data");
//             resolve(200);
//         },2000);
//     });
// }
// async function getWeatherData() {
//      await api();  //1st call
//      await api();
// }


                         //    Async-Await (easiest method)
// function getData(dataId,getNextData) {
//      return new Promise((resolve,reject) => {
//         setTimeout(() =>{
//             console.log("data",dataId);
//             resolve("success");
//         },1000);
//     });
// }

//                     //    Async-Await (easiest method)
// async function getAllData(){
//     console.log("getting data1.....");
//     await getData(1);
//     console.log("getting data2.....");
//     await getData(2); 
//     console.log("getting data3.....");
//     await getData(3); 
//     console.log("getting data4.....");
//     await getData(4);
//     console.log("getting data5.....");
//     await getData(5);

// }

                        //   IIFE(automatically and immediately call )
            
function getData(dataId,getNextData) {
     return new Promise((resolve,reject) => {
        setTimeout(() =>{
            console.log("data",dataId);
            resolve("success");
        },1000);
    });
}


(async function getAllData(){
    console.log("getting data1.....");
    await getData(1);
    console.log("getting data2.....");
    await getData(2); 
    console.log("getting data3.....");
    await getData(3); 
    console.log("getting data4.....");
    await getData(4);
    console.log("getting data5.....");
    await getData(5);
})();
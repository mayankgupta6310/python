let marks=[22,23,23,44,45,55,45];
for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}
console.log(marks);
console.log(marks.length);
console.log(marks[2]);
let cities =["pune","delhi","mumbai","hyderabad","gurgaon"];
for ( let city of cities){
    console.log(city.toUpperCase());
}
//find average marks 
let sum=0;
for(let i=0;i<marks.length;i++){
   sum+=marks[i];
}
avg=sum/marks.length;
console.log('average:',avg);
// 10% discount from all prices 
let price=[250,645,300,900,50];
for(let i=0;i<price.length;i++){
   let offer=price[i]/10;
   price[i]=price[i]-offer;
}
// delete ,add and replace name of companies in an array
console.log("after discount",price);
let arr=["Bloomberg","Microsoft","Uber","Googke","IBM","Netflix"];
arr.shift();
arr.splice(3,1,"Ola");
arr.push("Amazon");
console.log(arr);


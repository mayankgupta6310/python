// first of all access the node(div/class/id etc..)


// let heading=document.getElementById("heading");
// console.dir(heading);

// let heading1=document.getElementsByClassName("heading2");
// console.dir(heading1);



// // return elements using on tag
// let heading3=document.getElementsByTagName("h4");
// console.dir(heading3);


// // only return first id/class/tag
// let firstElement=document.querySelector("h1");
// console.dir(firstElement);


// // for all elements
// let elements=document.querySelectorAll("h1");
// console.dir(elements);
// let div=document.querySelector("div")
// console.dir(div);



// return all text 
// console.log(div.innerText);
// console.log(div.innerHTML);
// console.log(div.innerHTML);



// // it returs hidden text
// console.log(div.textContent);
// // access the tag using querySelector
// let h2=document.querySelector("h2");
// console.dir(h2.innerText);

 
// // and then perform concatinate oprn usin "+" oprator
// h2.innerText=h2.innerText + " from Apna College students";
// let divs=document.querySelectorAll(".box");
// console.log(divs);
// // console.dir(divs);
// idx=1;
// for (div of divs){
//     div.innerText=`new unique values ${idx}`;
//     idx++;
// }


// to get attribute 
let ele =document.querySelector("div");
console.log(ele);
let id=ele.getAttribute("id");
console.log(id);
let name=ele.getAttribute("name");
console.log(name);

// to change style
ele.style.backgroundColor="green";
// ele.style.visibility="hidden";


// 
let newbtn=document.querySelector("button");
// console.log(newbtn);

let div=document.querySelector("div");
// div.append(newbtn);
// div.prepend(newbtn);
div.after(newbtn);
// div.before(newbtn);


// create a new element and add to the body
let newHeading=document.createElement("h1");
newHeading.innerHTML="<i>Hi,I am New!</i>";
document.querySelector("body").prepend(newHeading);






// event handeling
let btn1=document.querySelector('#btn1');
btn1.onclick=()=>{
    console.log("btn1 was clicked");
    let a =25;
    a++;
    console.log(a);
}
// event object(type/target/clientX,clientY etc..)
btn1.onclick=(evt)=>{
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
     console.log(evt.clientX,evt.clientY);

}
// add and remove Event listener(Click/onclick/onmouseover etc..)
btn1.addEventListener("click",()=>{
    console.log("button was clicked-Handler1");
});

btn1.addEventListener("click",()=>{
    console.log("button was clicked-Handler2");
});

let handler3=()=>{
    console.log("button was clicked-Handler3");
};
btn1.addEventListener("click",handler3);

btn1.addEventListener("click",()=>{
    console.log("button was clicked-Handler4");
});
// to remove a event listener 
btn1.removeEventListener("click",handler3);

let div=document.querySelector("div");
div.onmouseover=()=>{
    console.log("you are inside div");
}
// student object

// const student ={
//     fullName: "Mayank Gupta ",
//     marks:90,
//     printMarks() {
//         console.log("marks=",this.marks);
//     },
// };

const employee ={
    calTax(){
       console.log("tax rate is 10%");
    }
};
// New Employees 
const karanArjun1 ={
    salary:5000
};
const karanArjun2 ={
    salary:5000
};
const karanArjun3 ={
    salary:5000
};
const karanArjun4 ={
    salary:5000
};
//  create a prototype of calTax() for all Objects
karanArjun1.__proto__ = employee;
karanArjun2.__proto__ = employee;
karanArjun3.__proto__ = employee;
karanArjun4.__proto__ = employee;



//  create classes 
class ToyotaCar {
    constructor(brand,mileage){
        console.log("creating new object");
        this.brand =brand;
        this.mileage =mileage;
    }
    start() {
        console.log("Start");
    }
    stop() {
        console.log("stop");
    }

    setBrand(brand,mileage){
        this.brand=brand;
    }
}

// create an object like fortuner 
let fortuner = new ToyotaCar("fortuner",10); //constructor
console.log(fortuner);
// fortuner.setBrand("fortuner",10); 
let lexus = new ToyotaCar("lexus",12);   //constructor
console.log(lexus);
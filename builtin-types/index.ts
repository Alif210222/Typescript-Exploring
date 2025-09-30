// Built in javascript data type 
let userId: number;
let firstName:string;
let lastName:string;
let fullName:string;
let isActive:boolean;

userId=239;
firstName="Alif";
lastName="Sarker";
fullName=firstName.concat( lastName)
isActive=true

console.log(fullName)
console.log(fullName.split(" "))
console.log(fullName.toLocaleUpperCase())
console.log(fullName.toLocaleLowerCase())

//void function 
function number():void{
    console.log("This is void function.")
}
number();

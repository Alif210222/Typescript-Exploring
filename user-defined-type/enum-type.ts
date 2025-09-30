// Enum-type ==> store constant vale . Duplicate value  not allowed 

// enum types : numeric , string, hetergenous

// numeric type : 
enum RequestType{
    readData = 0,
    saveData = 1,
    deleteData = 2,
}
// console.log(RequestType);
// console.log(RequestType.deleteData);
// console.log(RequestType["deleteData"]);


// string type data enum
enum RequestType2{
    readData= "readData",
    saveData = "saveData",
    deleteData= "deleteData",
}
// console.log(RequestType2.saveData)


// hetarojenuous enum 
enum RequestType3{
    readData= "readData",
    saveData = "saveData",
    deleteData= "deleteData",
    id= 435
}
console.log(RequestType3.id)
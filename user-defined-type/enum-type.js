// Enum-type ==> store constant vale . Duplicate value  not allowed 
// enum types : numeric , string, hetergenous
// numeric type : 
var RequestType;
(function (RequestType) {
    RequestType[RequestType["readData"] = 0] = "readData";
    RequestType[RequestType["saveData"] = 1] = "saveData";
    RequestType[RequestType["deleteData"] = 2] = "deleteData";
})(RequestType || (RequestType = {}));
// console.log(RequestType);
// console.log(RequestType.deleteData);
// console.log(RequestType["deleteData"]);
// string type data enum
var RequestType2;
(function (RequestType2) {
    RequestType2["readData"] = "readData";
    RequestType2["saveData"] = "saveData";
    RequestType2["deleteData"] = "deleteData";
})(RequestType2 || (RequestType2 = {}));
// console.log(RequestType2.saveData)
// hetarojenuous enum 
var RequestType3;
(function (RequestType3) {
    RequestType3["readData"] = "readData";
    RequestType3["saveData"] = "saveData";
    RequestType3["deleteData"] = "deleteData";
    RequestType3[RequestType3["id"] = 435] = "id";
})(RequestType3 || (RequestType3 = {}));
console.log(RequestType3.id);

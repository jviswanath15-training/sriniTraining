// conditions

// if true do this one or do this one


// {} --> object
// [] --> array , list 

const objEmployee = {
   empId: 10,
   name: 'srinivas',
   age: 22,
   dob: "12/2/2001"
};


function returnUserId(obj){
   return obj.empId;
}

const empId = returnUserId(objEmployee);

console.log('empId', empId);

console.log('empId2', returnUserId({})); // undefined

// we have modified above function if no empid present it should return a value , Employee is not found...

function returnUserIdModified(obj){
   if(obj && obj.empId){
       return obj.empId;
   } else {
      return "Employee is not found";
   }
}

console.log('empId2', returnUserIdModified({}));

const objNew = {
   empId: 0,
   name: 'srinivas',
   age: 22,
   dob: "12/2/2001"
};

// // we have modified above function if no empid present it should return a value , Employee is not found. also if empid is zero should return a message, Welcome to onboard. new id is 100

function returnUserIdModifiedV2(obj){
   //simple if condition
   if(obj && obj.empId === 0) {
      return "Welcome to onboard. new id is 100";
   }

   // if else condition
   if(obj && obj.empId){
       return obj.empId;
   } else {
      return "Employee is not found";
   }
}


console.log('empId2', returnUserIdModifiedV2(objNew));

// if else if else
   // value is 1 to 100 --> return 100
 // value is 100 to 1000 --> return 1000
 // more than 1000 --> return 1001
 // else 0
function returnUserIdModifiedV3(value){

   if(value >0 && value < 100) {
      return 100

   } else if(value > 100 && value<1001){
      return 1000

   } else if (value > 1000) {
      return 1001
   } else {
      return 0;
   }
  
}

// console.log('returnUserIdModifiedV3', returnUserIdModifiedV3(50));
// console.log('returnUserIdModifiedV3', returnUserIdModifiedV3(250));
// console.log('returnUserIdModifiedV3', returnUserIdModifiedV3(1050));
// console.log('returnUserIdModifiedV3', returnUserIdModifiedV3(0));



function returnUserIdModifiedV4(name){

   if(name === "srinivas") {
      return 100

   } else if(name === "kota"){
      return 1000

   } else if (name === "test") {
      return 1001
   } else {
      return 0;
   }
  
}

// console.log('returnUserIdModifiedV4', returnUserIdModifiedV4("test"));
// console.log('returnUserIdModifiedV4', returnUserIdModifiedV4(""));
// console.log('returnUserIdModifiedV4', returnUserIdModifiedV4("srinivas"));
// console.log('returnUserIdModifiedV4', returnUserIdModifiedV4("kota"));


// switch statement

console.log('switch example')

function switchFunction(name){

   switch(name) {
      case  "srinivas": return 100;
      case "kota": return 1000;
      case "test": return 1001;
      default: return 0;
   }

}

// console.log('switchFunction', switchFunction("test"));
// console.log('switchFunction', switchFunction(""));
// console.log('switchFunction', switchFunction("srinivas"));
// console.log('switchFunction', switchFunction("kota"));


function switchFunctionDefaultValue(name="viswa"){

   switch(name) {
      case  "srinivas": return 100;
      case "kota": return 1000;
      case "test": return 1001;
      case "viswa": return -1;
      default: return 0;
   }

}

// console.log('switchFunctionDefaultValue', switchFunctionDefaultValue("test"));
// console.log('switchFunctionDefaultValue', switchFunctionDefaultValue(""));
// console.log('switchFunctionDefaultValue', switchFunctionDefaultValue("srinivas"));
// console.log('switchFunctionDefaultValue', switchFunctionDefaultValue("kota"));
// console.log('switchFunctionDefaultValue', switchFunctionDefaultValue());


// assignment 1: in switch case statement , how to write if multiple conditions 

// what is an array

const a = 10;

const list = [1,2,2,3,4,55,99];

console.log('list type', typeof list);

// number, string ,boolen, undefined, object

// Types are divided into two types

// 1) value type 

// 2) reference type

// Assignment 2: what is =, ==, === in JS?
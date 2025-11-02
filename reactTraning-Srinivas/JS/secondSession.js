// add , sub, mul, div and %

// const a = 10;
// const b = 20;

// const c = a + b;

// console.log('c value is', c);

// function add(x ,y) {
//     // console.log('x value is', x);
//     // console.log('y value is', y);
//     return x+y;
// }

// console.log('add 1,2', add(1,2));

// console.log('add 40, 20',add(40,20));

// console.log('add a, b',add('a','b')); // dynamic typing 

// console.log('add 1, b',add(1,'b'));

// console.log('add 1, false',add(1, false));

// console.log('add 1, true',add(1, true));

// Dynamic Typing

// let value = 1;

// console.log('value type', typeof value);

// value = "hello";

// console.log('value type after updating value to hello:', typeof value);

// value = true

// console.log('value type after updating value to true:', typeof value);

// value = null

// console.log('value type after updating value to null:', typeof value);

// value = undefined

// console.log('value type after updating value to undefined:', typeof value);


// Adding numbers only instead of all data types

function add(x ,y) {
   if(typeof x === "number" && typeof y === "number"){
    return x+y;
   } 
   return "please send numbers only";
}

// console.log('add 1,2', add(1,2));

// console.log('add 40, 20',add(40,20));

// console.log('add a, b',add('a','b')); // dynamic typing 

// console.log('add 1, b',add(1,'b'));

// console.log('add 1, false',add(1, false));

// console.log('add 1, true',add(1, true));

// default value 

const PIE_VALUE = 3.15;

function addDefault(x ,y=0) {
    // if(y === "pie") {
    //     y =3.15;
    // }
   if(typeof x === "number" && ( typeof y === "number") ){
    return x+y;
   } 
   return "please send numbers only";
}

console.log('add 1,2', addDefault(1,2));

console.log('add 40, 20',addDefault(40,20));

console.log('add 40, 20',addDefault(40));

console.log('add 40, 20',addDefault(40, "b"));

// considering pie as y value, please consider 3.15 

console.log('add 40, pie',addDefault(40,PIE_VALUE));

console.log('add PIE_VALUE, 40',addDefault(PIE_VALUE, 40));


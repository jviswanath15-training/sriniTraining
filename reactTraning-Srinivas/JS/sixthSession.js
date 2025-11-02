
// array loops 

let employees = [
  {
    id: 1,
    name: "Alice",
    position: "Software Engineer",
    salary: 80000
  },
  {
    id: 2,
    name: "Bob",
    position: "Project Manager",
    salary: 95000
  },
  {
    id: 3,
    name: "Charlie",
    position: "UX Designer",
    salary: 75000
  },
  {
    id: 4,
    name: "Diana",
    position: "Data Analyst",
    salary: 70000
  }
];

// foreach 
let salary = 0;
employees.forEach(rec => { salary = salary + rec.salary} );

// console.log('salary', salary);

// console.log('employees', employees);



const objEmployee =  {
    id: 1,
    name: "Alice",
    position: "Software Engineer",
    salary: 80000,
    address: 'USA'
  };

  // My Id is 1, name is ALice, position is Software Engineer, salary is 80000.

 const str =  "my id is" + objEmployee.id + ", name is " + objEmployee.name + ", position is" +  objEmployee.position + " salary is" + objEmployee.salary;

//  console.log('object keys', Object.keys(objEmployee)); // left side values

//   console.log('object values', Object.values(objEmployee)); // right side values

   let str1 = "my"
    // Object.keys(objEmployee).forEach(rec => { str1 = str1 + " "+rec + " is " + objEmployee[rec] + "," });

    //   Object.keys(objEmployee).forEach((rec, index) => { str1 = str1 + " "+rec + " is " + objEmployee[rec] +  "," + index});


     //   Object.keys(objEmployee).forEach((rec, index) => { str1 = str1 + " "+rec + " is " + objEmployee[rec] +  "," + index +  Object.keys(objEmployee).length});

      //  Object.keys(objEmployee).forEach((rec, index) => { str1 = str1 + " "+rec + " is " + objEmployee[rec] +  (index  !==  Object.keys(objEmployee).length -1 ? "," : "." ) });

      const ObjKeys =  Object.keys(objEmployee);

      ObjKeys.forEach((rec, index) => { str1 = str1 + " "+rec + " is " + objEmployee[rec] +  (index  !== ObjKeys.length -1 ? "," : "." ) });

   console.log('str1', str1);


   //condition rendering 

//    if(index === ObjKeys.length - 1) {
//     //
//    } else {
//     //
//    }

// condition rendering index === ObjKeys.length - 1 ? "if part" : "else part"


let x =1; // assignment 

let y = 1; // number

let z = "1"; //string

 console.log("x == y" , x == y) // comparision --> true

console.log("x == z" ,x == z) // true --> false  compare only value no comparision for type

console.log("x === y" ,x === y) // true

console.log("x === z" ,x === z); //false --> here compare both value and type
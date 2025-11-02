

// Array functions 

let listOfObjects = [
  { id: 1, name: "Alice", age: 30, city: "New York" },
  { id: 2, name: "Bob", age: 24, city: "London" },
  { id: 3, name: "Charlie", age: 35, city: "London" },
  { id: 4, name: "Diana", age: 28, city: "Tokyo" },
  { id: 5, name: "Eve", age: 42, city: "Sydney" },
  { id: 6, name: "Frank", age: 29, city: "London" },
  { id: 7, name: "Grace", age: 31, city: "Rome" },
  { id: 8, name: "Heidi", age: 22, city: "Madrid" },
  { id: 9, name: "Grace", age: 38, city: "Moscow" },
  { id: 10, name: "Judy", age: 27, city: "Beijing" }
];

// listOfObjects.pop();
// listOfObjects.pop();
// listOfObjects.pop();
// listOfObjects.pop();



//arraysol functions =>

// listOfObjects = listOfObjects.filter(listObj => listObj.city === "London" );



// console.log('listOfObjects ', listOfObjects);


// listOfObjects = listOfObjects.filter(listObj => listObj.city === "Hyderabad" );



// console.log('listOfObjects not london', listOfObjects);

//.filter --> list ==> 0 to max list

// console.log('listOfObjects not london filter', listOfObjects.filter(listObj => listObj.city === "London" ));

// // listOfObjects = listOfObjects.find(listObj => listObj.city === "London" );



// console.log('listOfObjects not london find ', listOfObjects.find(listObj => listObj.id === 3 ));

// console.log('listOfObjects not london find name ', listOfObjects.find(listObj => listObj.id === 3 ).name);

// console.log('listOfObjects not london find name ', listOfObjects.map(listObj =>  listObj.id === 3 ).name);

// .map 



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

employees = employees.map(x => x.salary = x.salary + x.salary*.1)

console.log('employee after salary increment', employees);
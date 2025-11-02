

// plag and play with object and arrays


const objEmployee = {
    id: 120,
    name: 'Srini',
    design: 'SA',
    departmentId: 101,
    exp: 10,
    domainId: 100
};

const objDepartment= {
    id: 101,
    name: 'Developement',
    noofEmployees: 100
};

const objDomain = {
    id: 100,
    name: 'JS',
    VP: 'xyz'
};

const objDisplayObj = {
    Name: objEmployee.name,
    design: objEmployee.design,
    departName: objEmployee.departmentId === objDepartment.id ? objDepartment.name : "",
    domainName: objEmployee.domainId === objDomain.id ? objDomain.name : ""
};

// console.log('objDisplayObj', objDisplayObj);

// spread operator ...

const tempObj = {
  
    ...objDepartment,
    ...objEmployee, 
    departID: objDepartment.id,
    //departName: objEmployee.departmentId === objDepartment.id ? objDepartment.name : "",
    domainName: objEmployee.domainId === objDomain.id ? objDomain.name : ""
}

// console.log('tempObj', tempObj);


const fruits1 = ["apple", "orange", "kiwi"];

const fruits2 = ["mango","apple", "goa"];

const fruits = [...fruits1,...fruits2];

 console.log('fruits', fruits);

 const obj = {id: 1, id:2, id: 3} // it will override prev value

  console.log('obj', obj);

  const list = [1,1,2,2,2,3,3,0];

  
  console.log('list', list);


  // separation 


   
// const objEmployee = {
//     id: 120,
//     name: 'Srini',
//     design: 'SA',
//     departmentId: 101,
//     exp: 10,
//     domainId: 100
// };

const { id: employeeID, name, design, departmentId, exp, domainId } = objEmployee;


  const users = [
  { name: "Viswa", role: "Architect" },
  { name: "Tej", role: "Student" }
];

const [user1, x ] = users;

console.log('user1', user1);

console.log('user2', x);


// // Destructure first object directly
// const [user1, user2] = users;
// const { name: userName, role } = user1;


 setTimeout(() => {
    const log = displayName("viswa");
    console.log("setTimeout", log);
 }, 1000); // 1000 is 1000ms --> 1sec --> call once


 function displayName() {
    return `My name is ${name} and I am learning about how to handle exception in javascript`;
 }

 setInterval(() => {
    const log = displayName("viswa");
    console.log("interval", log);
 }, 3000); // 1000 is 1000ms --> 1sec --> repeating 


//Exception 
try{
 console.log('user1 name ', user1.name1.test);
}
catch(error) {
    console.log('exception while printing the user1 name and exeption is:', error.message);
}

console.log('user2 name', x.name);


// set timeout


// Rest operator ...

function add(x,y,z,a,b,c) {
    return x+y+z+a+b+c;
}

function add(x,y,z,a,b) {
    return x+y+z+a+b;
}

function add(x,y,z,a) {
    return x+y+z+a;
}

function add(x,y,z) {
    return x+y+z;
}



function addRest(...numbers) { // inside argument ... is called rest operator
    // return x+y+z+a+b+c;
    let number = 0;
     numbers.forEach(x => { number = x+number});
     return number;
}




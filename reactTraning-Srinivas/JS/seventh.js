//import and export

function add(x,y) {
    return x+y;
}

function sub(x,y) {
    return x-y;
}

//module.exports = { add, sub}; 

//module.exports = sub; 

// export default add; // default export

// export default sub; // A module cannot have multiple default exports.ts(2528)

// export {add, sub}; // with out default export - simple export


// console.log('adding new numbers', add(1,2)); // 3

// console.log('subt new numbers', sub(1,2)); // -1

// const DEFAULT_NUMBER = 10;

// const default_exports = {
//     x: add,
//     y: sub,
//     DEFAULT_NUMBER: DEFAULT_NUMBER
// };

// export default default_exports;



const objEmp = {
    id: 1,
    name: 'viswa',
    design: 'A',
    exp: 12,
    address: {
        address1: 'xyz',
        address2: 'hyd',
        pincode: 500089
    }
};

// console.log('empid ', objEmp.id);

// console.log('empinamed ', objEmp.name);

// console.log('exp ', objEmp.exp);

// const id = objEmp.id;

// const exp = objEmp.exp;

// const name = objEmp.name;


const { id:id1, exp, name, design, address } = objEmp;  // destuctring object // advanced JS introduced the concept called de-structring 

// id1 is any other name  --> alias for a variable
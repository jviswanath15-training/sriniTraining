// object and arrays

// const name = '';
// const age = 1;
// const address =

// Multiple fields are required to describe one thing


// Object defination: 
// 1) starts with {  end with }
// 2) we can define any no of properties(keys)
// 3) assignment we use : inside object
// 4) we use ,(comma) after property assignment
// 5) value store in heap memory, in variable we can store address of obj.

const obj = { /// 0001
    id: 1,
    name: 'Srini',
    address: 'USA'
};

const obj_updated = obj; /// 0001


// console.log('obj', obj);

// console.log('obj_updated', obj_updated);




// const id =100;
// // In below statement we try to re-assign so we got TypeError: Assignment to constant variable.
//  // id =101;

// console.log('id', id);
// console.log('obj.id before update', obj.id);

// obj.id = 2;

// console.log('obj.id', obj.id);

// // obj = {}; // TypeError: Assignment to constant variable.

// let id_updated = id;

// console.log('id_updated', id_updated);

// id_updated = 200; 

// console.log('id', id);
// console.log('id_updated after update', id_updated);

// const obj_withNewRef = Object.assign({},obj); // here obj_withNewRef is holding diff address so changes in obj will not effect

// obj_updated.address = "india, usa";

// console.log('obj_withNewRef', obj_withNewRef);


// console.log('after updating the address in obj');

// console.log('obj', obj);

// console.log('obj_updated', obj_updated);



const obj_obj = { /// 0001
    ref_number: 1234,
    office_name: 'TCS',
    address: [
            {
                address1: 'hyderabad',
                country: 'india'
            },
            {
                address1: 'Banglore',
                country: 'india'
            }
   ]
};

// obj_obj.address[0].address1;

// obj_obj.address[obj_obj.address.length - 1].address1;


// const list = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];

// console.log('list', list);

// console.log('list first', list[0]);

// console.log('list last', list[list.length - 1]);

// console.log('list length', list.length);


// const address_list = [
//             {
//                 address1: 'hyderabad',
//                 country: 'india'
//             },
//             {
//                 address1: 'Banglore',
//                 country: 'india'
//             },
//             {
//                 address1: 'Vizag',
//                 country: 'india'
//             }
//    ]

//    console.log('address_list', address_list);

//    console.log('address_list first', address_list[0]);

//    console.log('address_list list', address_list[address_list.length - 1]);










// Read more about Value type vs Reference Type..



const listOfObjects = [
  { id: 1, name: "Alice", age: 30, city: "New York" },
  { id: 2, name: "Bob", age: 24, city: "London" },
  { id: 3, name: "Charlie", age: 35, city: "London" },
  { id: 4, name: "Diana", age: 28, city: "Tokyo" },
  { id: 5, name: "Eve", age: 42, city: "Sydney" },
  { id: 6, name: "Frank", age: 29, city: "London" },
  { id: 7, name: "Grace", age: 31, city: "Rome" },
  { id: 8, name: "Heidi", age: 22, city: "Madrid" },
  { id: 9, name: "Ivan", age: 38, city: "Moscow" },
  { id: 10, name: "Judy", age: 27, city: "Beijing" }
];

console.log('who is staying in london', listOfObjects.map(x => x.city === "London"));
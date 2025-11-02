
// const { add, sub } = require('./seventh'); // with out package.json and type=module
import default_exports from './seventh.js';

// const sub = require('./seventh');

console.log('default_exports', default_exports);

// const x= default_exports.x;

// const DEFAULT_NUMBER = default_exports.DEFAULT_NUMBER;

// const y = default_exports.y;


const { x, y , DEFAULT_NUMBER} = default_exports;

console.log('adding new numbers', x(DEFAULT_NUMBER,2)); // 3

console.log('subtracking two numbers', y(10,2)); // 3

// if i export as default we can any name during import
// if i export with out default we should use same name during import
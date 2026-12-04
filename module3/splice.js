const fruits = ['Apple', 'Banana', 'Mango', 'Orange'];
const numbers = [10, 20, 30, 40, 50];

// syntext
// array.splice(start, deleteCount, item1, item2, ...);

// remove elements
fruits.splice(1, 2);
console.log(fruits);

// add elements
fruits.splice(2, 0, 'Mango', 'Grapes');
console.log(fruits);

// replace elements
fruits.splice(3, 1, 'banana');
console.log(fruits);

// negative indexing
numbers.splice(-1, 1);
console.log(numbers);
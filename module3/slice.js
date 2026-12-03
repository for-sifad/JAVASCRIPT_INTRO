const fruits = ["Apple", "Banana", "Cherry", "Date"];
const lang = 'JavaScript';
const numbers = [10, 20, 30, 40, 50];

// array slice
console.log(fruits.slice(1, 3));

// string slice
console.log(lang.slice(0, 4));

// pass only one argument to grab everything from that index onward
console.log(lang.slice(4))

// negative indexes count backward
console.log(numbers.slice(-2))

// cloning an entire array
const copy = numbers.slice();
console.log(copy);
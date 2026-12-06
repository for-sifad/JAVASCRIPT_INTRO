// task 1: Write a JavaScript code to reverse the array colors without using the reverse method.
const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

const revColors = [];
for(let color of colors){
    revColors.unshift(color);
};
console.log(revColors);



// task 2: Write a JavaScript code to get the even numbers from an array using any looping technique.
const numbers = [12, 98, 5, 41, 23, 78, 46];

const evenNumbers = [];
for (let num of numbers){
    if (num % 2 === 0){
        evenNumbers.push(num);
    };
};
console.log(evenNumbers);
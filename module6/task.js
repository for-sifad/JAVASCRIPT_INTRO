// task 1: Write a JavaScript code to reverse the array colors without using the reverse method.
const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

const revColors = [];
for(let color of colors){
    revColors.unshift(color);
};
console.log(revColors);

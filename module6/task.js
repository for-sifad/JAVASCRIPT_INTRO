// task 1: Write a JavaScript code to reverse the array colors without using the reverse method.
const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

const revColors = [];
for (let color of colors) {
    revColors.unshift(color);
};
console.log(revColors);



// task 2: Write a JavaScript code to get the even numbers from an array using any looping technique.
const numbers = [12, 98, 5, 41, 23, 78, 46];

const evenNumbers = [];
for (let num of numbers) {
    if (num % 2 === 0) {
        evenNumbers.push(num);
    };
};
console.log(evenNumbers);


// task 3: Use a for...of loop to concatenate all the elements of an array into a single string.
const names = ['Tom', 'Tim', 'Tin', 'Tik'];

let concatNames = '';
for (let name of names) {
    concatNames = concatNames + name;
};
console.log(concatNames);



// task 4: Reverse the words of a sentence. Only the position of the word will be reversed. check out the output.
const statement = 'I am a hard working person';

const splitedStatement = statement.split(' ');
let revStatement = '';
for (let split of splitedStatement) {
    revStatement = split + ' ' + revStatement;
};
console.log(revStatement)
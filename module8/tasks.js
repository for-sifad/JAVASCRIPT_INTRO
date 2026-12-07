// task 1: Write a function to convert temperature from Celsius to Fahrenheit.
function celToFahr(celsius) {
    const fahrenheit = (celsius * 1.8) + 32;
    return fahrenheit;
};

const fahrenheit = celToFahr(10);
console.log(fahrenheit);


// task 2: You are given an array of numbers. Count how many times the a number is repeated in the array.
function countNumbers(array, num) {
    let count = 0;
    for (let arr of array) {
        if (num === arr) {
            count++;
        };
    };
    return count;
};

const numbers = [5, 6, 11, 12, 98, 5];
const countNum = countNumbers(numbers, 5);
console.log(countNum);


// task 3: Write a function to count the number of vowels in a string.
function countVowels(sentence) {
    let count = 0;
    for (let sen of sentence) {
        let latter = sen.toLowerCase();
        if (latter === 'a' ||
            latter === 'e' ||
            latter === 'i' ||
            latter === 'o' ||
            latter === 'u') {
            count++;
        };
    };
    return count;
}

const sentence = 'I am learning Programming to become a programmer.';
const countOfVowels = countVowels(sentence);
console.log(countOfVowels);

// task 1: Take four parameters. Multiply the four numbers and then return the result
function multiply(num1, num2, num3, num4) {
    const result = num1 * num2 * num3 * num4;
    return result;
}
const result = multiply(2, 5, 10, 20);
console.log(result);


// task 2: Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result
function evenOdd(number) {
    if (number % 2 !== 0) {
        return number * 2;
    }
    return number / 2;
};
const final = evenOdd(10);
console.log(final);


// task 3: Write a function called makeAvg() which will take an array of integers and the size of that array and return the average of those values
function makeAvg(array, size) {
    let total = 0;
    for (let arr of array) {
        total = arr + total;
    };
    return total / size;
};
const avg = makeAvg([10, 20, 30, 40, 50], 5);
console.log(avg);


// task 4: Write a function called countZero() which will take a binary string as parameter and count how many 0’s are there in that string
function countZero(binary) {
    let count = 0;
    for (let bin of binary) {
        if (bin === '0') {
            count++;
        };
    };
    return count;
};
const zero = countZero('010110010100011010');
console.log(zero);


// task 5: Write a function called oddEven() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd
function oddEven(number){
    if(number % 2 === 0){
        return 'even';
    };
    return 'odd';
};
const oddOrEven = oddEven(10);
console.log(oddOrEven);
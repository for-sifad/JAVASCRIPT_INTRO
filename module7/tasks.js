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


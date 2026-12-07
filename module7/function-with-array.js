function sumOfNumbers(numbers) {

    let sum = 0;

    for (num of numbers) {
        sum = sum + num;
    };

    return sum;
}


const numbers = [10, 20, 30, 40, 50];
const result = sumOfNumbers(numbers);
console.log(result);
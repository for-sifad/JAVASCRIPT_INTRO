function sumOfNumbers(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum = sum + num;
    };
    return sum;
}

const numbers = [10, 25, 30, 45, 50];
const result = sumOfNumbers(numbers);
console.log(result);


function evensOnly(numbers){
    let evens = [];
    for(const num of numbers){
        if(num % 2=== 0){
            evens.push(num);
        };
    };
    return evens;
};

const evens = evensOnly(numbers);
console.log(evens);


function evensSumOnly(numbers){
    let sum = 0;
    for(const num of numbers){
        if(num % 2=== 0){
            sum = sum + num
        };
    };
    return sum;
};

const sum = evensSumOnly(numbers);
console.log(sum);


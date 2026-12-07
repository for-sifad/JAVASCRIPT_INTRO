// odd avg
function oddAvg(numbers) {
    let count = 0;
    let sum = 0;
    for (let num of numbers) {
        if (num % 2 !== 0) {
            sum = sum + num;
            count++;
        };
    };
    return sum / count;
};

const numbers = [42, 13, 58, 65, 96, 77, 54];
const oddAverage = oddAvg(numbers);
console.log(oddAverage);


// even avg
function evenAvg(numbers) {
    let count = 0;
    let sum = 0;
    for (let num of numbers) {
        if (num % 2 === 0) {
            sum = sum + num;
            count++;
        };
    };
    return sum / count;
};

const evenAverage = evenAvg(numbers);
console.log(evenAverage);



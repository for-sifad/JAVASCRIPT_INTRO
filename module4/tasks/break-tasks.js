// Write a loop 1 to 200. Use break to exit the loop once you find 100.
for (let i = 1; i <= 200; i++) {
    console.log(i);
    if (i >= 100) {
        break;
    };
};


// Write a while loop that adds numbers starting from 1, but stops (using break) as soon as the sum reaches or exceeds 100.
let sum = 0;
let i = 1;
while (true) {
    sum = sum + i;
    if (sum >= 100) {
        break;
    };
    i++;
};
console.log(sum);


// Write a loop that goes from 1 to 100, but stops (using break) when it encounters the first square number.
let num = 1;
while (num <= 100) {
    if (Number.isInteger(Math.sqrt(num))  && num !== 1) {
        console.log(num);
        break;
    };
    num++;
};
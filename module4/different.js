// 1. method
for (let i = 1; i <= 10; i += 2) {
    console.log(i);
};


// 2. method
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 1) {
        console.log(i)
    };
};


// 3. method
for (let i = 0; i <= 10; i++) {
    if (i % 2 !== 0) {
        console.log(i)
    };
};


// divisible by 3
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0) {
        console.log(i)
    };
};


// divisibale by 5
for (let i = 1; i <= 30; i++) {
    if (i % 5 === 0) {
        console.log(i)
    };
};


// divisibale by 3 or 5
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        console.log(i)
    };
};


// divisible by 3 and 5
for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log(i);
    };
};

// sum number wich are divisibale by 3 or 5
let sum = 0;
for (let i = 0; i <= 30; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        sum = sum + i;
    };
};

console.log(sum);

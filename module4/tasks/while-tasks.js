// "I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.
let next = 1;
while (next <= 60) {
    console.log('I will invest at least 6 hrs every single day for next 60 days!');
    next++;
};

// Find all the odd numbers from 61 to 100.
let odd = 61;
while (odd <= 100) {
    console.log(odd);
    odd += 2
};


// Find all the even numbers from 78 to 98.
let even = 78
while (even <= 98) {
    console.log(even);
    even += 2
};


// Display sum of all the odd numbers from 91 to 129.
let sum = 0;
let oddNum = 92
while (oddNum <= 129) {
    sum = sum + oddNum;
    oddNum += 2
};
console.log('sum:', sum);


// Display sum of all the even numbers from 51 to 85.
sum = 0;
let evenNum = 52;
while (evenNum <= 85) {
    sum = sum + evenNum;
    evenNum += 2
};
console.log('sum', sum);


// Generate a multiplication table for number 9.
let multificationTable = [];
let num = 1;
while (num <= 10) {
    let multification = 9 * num;
    multificationTable.push(multification)
    num++
};
console.log(multificationTable);


// Implement a countdown timer that counts down from 81 to 65.
let count = 81;
while (count >= 65) {
    console.log(count);
    count--;
};

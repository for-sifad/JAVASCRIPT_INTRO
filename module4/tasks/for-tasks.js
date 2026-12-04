// "I will invest at least 6 hrs every single day for next 60 days!" this message 60 times. So display this.

for (let i = 1; i <= 60; i++) {
    console.log('I will invest at least 6 hrs every single day for next 60 days!');
};


// Find all the odd numbers from 61 to 100.
for (let i = 61; i <= 100; i += 2) {
    console.log(i);
};


// Find all the even numbers from 78 to 98.
for (let i = 78; i <= 98; i += 2) {
    console.log(i);
};


// Display sum of all the odd numbers from 91 to 129.
let sum = 0;
for (let i = 91; i <= 129; i += 2) {
    sum = sum + i;
};
console.log('sum:', sum);


// Display sum of all the even numbers from 51 to 85.
sum = 0;
for (let i = 52; i <= 85; i += 2) {
    sum = sum + i;
};
console.log('sum', sum);


// Generate a multiplication table for number 9.
let multificationTable = [];
for (let i = 1; i <= 10; i++) {
    let multification = 9 * i;
    multificationTable.push(multification)
};
console.log(multificationTable);


// Implement a countdown timer that counts down from 81 to 65.
for (let i = 81; i >= 65; i--){
  console.log(i);
};
 










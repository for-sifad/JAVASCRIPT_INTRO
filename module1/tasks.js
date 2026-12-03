// task 1: You went to the supermarket to buy some oranges and apples. Calculate how much money the shopkeeper will return.

var appleOneKgPrice = 200;
var orraneOneKgPrice = 300;

var totalPrice = appleOneKgPrice + orraneOneKgPrice;

var iGiveMoney = 1000;
var willReturn = iGiveMoney - totalPrice;

console.log(willReturn, 'tk')


// task 2: Write a program to calculate the average marks of Mathematics, Biology, Chemistry, Physics, and Bangla of a student.

mathematicsMarks = 75.25;
biologyMarks = 65;
chemestryMarks = 80;
physicsMarks = 35.45;
banglaMarks = 99.50;

sumOfMarks = mathematicsMarks + biologyMarks + chemestryMarks + physicsMarks + banglaMarks;
averageMarks = sumOfMarks / 5;

console.log(averageMarks.toFixed(2));


// task 3: You task is to divide the given number by 5 and show the remainder as the output.

var theNumber = 119;
var theReminder = 119 % 5;
console.log(theReminder)



// task 4: explain what will and why!?

var a = isNaN('11');  // false beacse isNaN converts it into number before checking
var b = isNaN(2-10);  // false because -8 is also a number

console.log(typeof a);
console.log(b)

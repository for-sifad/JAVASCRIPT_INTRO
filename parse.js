var num1 = 20;
var num2 = '20';
var num3 = '20.5';

console.log(num1+num2);

var num2 = parseInt(num2);
console.log(num1+num2);

var num3 = parseFloat(num3);
console.log(num1+num3);

var num4 = 0.1;
var num5 = 0.2;
console.log(num4+num5)

var sum = (num4+num5).toFixed(1)
console.log(sum)
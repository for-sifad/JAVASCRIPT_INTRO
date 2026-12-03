var num1 = 20;
var num2 = '20';
var num3 = '20.5';

console.log(num1 + num2);

var num2 = parseInt(num2);
console.log(num1 + num2);

var num3 = parseFloat(num3);
console.log(num1 + num3);

var num4 = 0.1;
var num5 = 0.2;
console.log(num4 + num5)

var sum = (num4 + num5).toFixed(1);
console.log(sum);
var num6 = Number('20')
console.log(typeof num6)
console.log(num1 + num6)

var nAn = parseInt('sifad');
console.log(nAn)

var infinity = 10 / 0;
console.log(infinity)
console.log(typeof infinity)

var maiusInfinity = -10 /0
console.log(maiusInfinity)

var a = isNaN(a)
console.log(a)
console.log(typeof a)

var b = null;
console.log(b)
console.log(typeof b)  // object

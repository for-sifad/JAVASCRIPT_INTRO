const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const revNumbers = numbers.reverse();
console.log(revNumbers);

let revNumbers0 = [];
for (let num of numbers) {
    revNumbers0.unshift(num);
};
console.log(revNumbers0);


let revNumbers2 = []
for (let i = 0; i < numbers.length; i++) {
    revNumbers2.unshift(i);
};
console.log(revNumbers2);


for (let i = numbers.length - 1; i >= 0; i--){
    console.log(i)
}



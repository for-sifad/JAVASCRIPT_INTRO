const friends = ['sakib', 'rakib', 'akib', 'takib', 'dakib'];
const friendsSort = friends.sort();
console.log(friendsSort);

const numbers = [1, 12, 8 , 6, 99, 7, 3];
const numbersSort = numbers.sort();
console.log(numbersSort);  // not working properly

// asc
const numbersAsc = [...numbers].sort(function(a, b) {return a - b});

// dsc
const numberDsc = [...numbers].sort(function(a, b) {return b - a});

console.log(numbersAsc, numberDsc);
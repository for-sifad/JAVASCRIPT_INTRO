// task 1
const sentence = 'Count how many times a string has the letter a';

let count = 0;
for (let i = 1; i <= sentence.length; i++) {
    if (sentence[i] === 'a' || sentence[i] === 'A') {
        count = 1 + count;
    };
};
console.log(count);



// task 2
// Check whether a string contains all the vowels a, e, i, o, u
if (sentence.toLowerCase().includes('a')
    && sentence.toLowerCase().includes('e')
    && sentence.toLowerCase().includes('i')
    && sentence.toLowerCase().includes('o')
    && sentence.toLowerCase().includes('u')) {
    console.log('this string contains all the vowels.');
};

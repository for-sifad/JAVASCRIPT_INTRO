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



// task 3
let sentence2 = 'If a given string has either x, replace x by y. if the given string has X, replace it by Y.';
sentence2 = sentence2.replaceAll('x', 'y');
sentence2 = sentence2.replaceAll('X', 'Y');
console.log(sentence2);



// task 4
let sentence3 = 'Capitalize Every first Letter of each word in a String.';
splitedSens = sentence3.split(' ');
let capitalizedsen = '';
for(let sen of splitedSens){
    capitalizedsen = capitalizedsen +  sen[0].toUpperCase() + sen.slice(1) + ' ';F
}
console.log(capitalizedsen);


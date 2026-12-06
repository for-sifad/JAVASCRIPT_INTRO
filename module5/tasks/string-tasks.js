// task 1
const sentence = 'Count how many times a string has the letter a';

let count = 0;
for(let i = 1; i <= sentence.length; i++){
    if(sentence[i] === 'a' || sentence[i] === 'A'){
        count = 1 + count;
    };
};
console.log(count);
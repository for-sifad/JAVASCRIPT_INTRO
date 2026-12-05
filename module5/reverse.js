const sentence = 'I am learning web dev.';

// method: 1
let reverse1 = '';
for(latter of sentence){
    reverse1 = latter + reverse1;
}
console.log(reverse1);



// method: 2
let reverse2 = '';
for(let i =0; i < sentence.length; i++){
    reverse2 = sentence[i] + reverse2;
}
console.log(reverse2);


// method: 3
let reverse3 = sentence.split('').reverse().join('');
console.log(reverse3);
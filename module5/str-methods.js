const jayga = 'andorkilla';
const sentence = 'I am a very good person and i am so hardworking also.';
const friends = ['samir', 'juthi', 'jidni', 'saiful', 'akash', 'hasib'];
const firstName = 'Sifad';
const lastName = 'Islam';

// slice
const jaygaSlice = jayga.slice(0, 5);
console.log(jaygaSlice);

// split
const sentenceSplit = sentence.split(' ');
console.log(sentenceSplit);

// join
const friendsJoin = friends.join('|');
console.log(friendsJoin);

// concat
console.log(firstName + ' ' + lastName);
const fullName = firstName.concat(' ').concat(lastName);
console.log(fullName);

// includes
const fullnameIn = fullName.includes('S');
console.log(fullnameIn);



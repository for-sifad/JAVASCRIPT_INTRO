const person = {
    name: 'Sifad',
    age: 18,
    study: 'diploma',
    profession: 'developer',
    'fav things': 'travel',
};

// dot notation
console.log(person.age);

// breket notation
console.log(person['fav things']);

// value update
person.age = 19;
person['profession'] = 'devops';
console.log(person);

// key name customize
const age = 'age';
console.log(person[age]);
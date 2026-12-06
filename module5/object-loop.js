const person = {
    name: 'Sifad',
    age: 19,
    profession: 'Student'
};


// way 1
for (const per in person) {
    console.log(person[per]);
};


// way 2
const keys = Object.keys(person);
for (const key of keys) {
    console.log(person[key]);
};
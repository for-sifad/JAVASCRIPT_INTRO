// method 1
const person = {
    name: 'Sifad',
    age: 19,
    profession: 'Student'
};
console.log(person);


// method 2
const person2 = new Object();
person2.name = 'Sifad';
person2.age = 19;
person2.profession = 'developer';
console.log(person2)


// method 3
const person3 = Object.create({
    introduce: function () {
        console.log(`my name is ${this.name}`)
    }
});
person3.name = 'Sifad';
person3.introduce();

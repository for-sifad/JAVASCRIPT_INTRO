// string type parameter
function isEvensizedOfStr(str) {
    const size = str.length;
    if (size % 2 === 0) {
        return true;
    };
    return false;
};

const sizeStr = isEvensizedOfStr('Bangladesh');
console.log(sizeStr);


// boolean type parameter
function doubleOrTriple(number, double) {
    if (double) {
        return number * 2;
    };
    return number * 3;
};

const isDouble = doubleOrTriple(10, true);
console.log(isDouble);


// array type parameter
function lengthOfElement(element) {
    return element.length;
};

const length = lengthOfElement([10, 3, 2, 67, 12, 89, 4]);
console.log(length);


// object type parameter
function ageOfPerson(person) {
    return person.age;
}

const age = ageOfPerson({
    name: 'Sifad',
    age: 19,
    profession: 'student',
});
console.log(age);
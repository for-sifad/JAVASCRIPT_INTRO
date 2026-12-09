function add(num1, num2) {
    return num1 + num2;
};

function subtract(num1, num2) {
    return num1 - num2;
};

function multiply(num1, num2) {
    return num1 * num2;
};

function devide(num1, num2) {
    return num1 / num2;
};

function calculator(num1, num2, operation) {
    if (operation === 'add') {
        return add(num1, num2);
    }
    else if (operation === 'subtract') {
        return subtract(num1, num2);
    }
    else if (operation === 'multiply') {
        return multiply(num1, num2);
    }
    else if (operation === 'devide') {
        return devide(num1, num2);
    }
    else {
        return "only 'add', 'subtract', 'multiply', and 'devide' are allowed.";
    };
};

const resultOfAdd = calculator(10, 10, 'add');
const resultOfSubtract = calculator(10, 5, 'subtract');
const resultOfMultiply = calculator(10, 10, 'multiply');
const resultOfDevide = calculator(10, 2, 'devide');
console.log(resultOfAdd, resultOfSubtract, resultOfMultiply, resultOfDevide);
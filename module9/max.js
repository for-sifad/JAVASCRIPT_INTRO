const disha = 68;
const shivam = 90;

if (disha > shivam) {
    console.log * ("Disha has more marks");
}
else {
    console.log("Shivam has more marks");
};

function maxTwo(num1, num2) {
    if (num1 > num2) {
        return num1;
    }
    else {
        return num2;
    }
};

const max1 = maxTwo(10, 20);
const max2 = maxTwo(30, 20);
const ultimateMax = maxTwo(max1, max2);
console.log(max1, max2, `The ultimate max is ${ultimateMax}`);

function maxOfThree(num1, num2, num3) {
    if (num1 > num2 && num1 > num3) {
        return 'number one is bigger.'
    }
    else if (num2 > num3 && num2 > num1) {
        return 'number two is bigger.'
    }
    else {
        return 'number three is bigger.'
    };
};

const maxThree = maxOfThree(30, 40, 99);
console.log(maxThree);

const max = Math.max(20, 56, 98, 77);
console.log(max);
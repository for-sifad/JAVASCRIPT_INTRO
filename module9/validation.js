function addition(num1, num2) {
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return 'Provde a valid number!';
    };

    return num1 + num2;
};

const result = addition(5, '5');
console.log(result);


function fullName(first, second) {
    if (typeof first !== 'string') {
        return 'Provide valid first name!';
    }
    else if (typeof second !== 'string') {
        return 'Provide valid second name!';
    };
    return first + ' ' + second;
};

const name = fullName('Sifad', 99)
console.log(name);


function getPrice(product) {
    if (typeof product !== 'object') {
        return 'Provide a valid object!';
    };

    return product.price;
}

const price = getPrice({ name: 'chulkanir danda', price: 35, color: 'green' });
const price2 = getPrice(10);
console.log(price, price2);


function getSecond(array) {
    if (!Array.isArray(array)) {
        return 'Provide a valid array!'
    };
    return array[1];
};

const second = getSecond(45);
console.log(second);
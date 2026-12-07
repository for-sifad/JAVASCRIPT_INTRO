// shortcut return
function total(price1, price2) {
    return price1 + price2;
};

const bill = total(10, 40);
console.log(bill);


// complex equation
function doMath(num1, num2) {
    const sum = num1 + num2;
    const subs = num1 - num2;
    const multi = sum * subs;
    const result = multi / 2;
    return result;
};

const result = doMath(30, 20);
console.log(result);
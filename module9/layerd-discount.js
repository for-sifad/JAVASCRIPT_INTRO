function layerdDiscount(quantity) {
    const first100Price = 100;
    const second200Price = 90;
    const thirdRemainingPrice = 70;

    if (quantity <= 100) {
        return quantity * first100Price;
    }
    else if (quantity <= 200) {
        const firstPrice = first100Price * 100;
        const remainingQuantity = quantity - 100;
        const upto100Price = remainingQuantity * second200Price;
        return firstPrice + upto100Price;
    }
    else {
        const firstPrice = first100Price * 100;
        const secondPrice = second200Price * 100;
        const remainingQuantity = quantity - 200;
        const moreThan200Price = remainingQuantity * thirdRemainingPrice;
        return firstPrice + secondPrice + moreThan200Price;
    };
};

const discount1 = layerdDiscount(100);
const discount2 = layerdDiscount(101);
const discount3 = layerdDiscount(201);
console.log(discount1, discount2, discount3);
function shoppingCost(shoppings) {
    let total = 0;
    for (const shopping of shoppings) {
        const thisProductPrice = shopping.quantity * shopping.price;
        total = total + thisProductPrice;
    }
    return total;
}

const shoppings = [
    { name: 'shampu', price: 300, quantity: 5 },
    { name: 'loshon', price: 220, quantity: 2 },
    { name: 'chiruny', price: 80, quantity: 1 },
];

const totalCost = shoppingCost(shoppings);
console.log(totalCost);
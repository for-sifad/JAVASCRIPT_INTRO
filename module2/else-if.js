const price = 5000;

const foodPrice = 500;
const age = 50;

if (price >= 5000) {
    // 10% discount
    const discount = price * 10 / 100
    const payAmmount = price - discount;
    console.log(payAmmount)
}
else if (price >= 3000) {
    // 5% discount
    const discount = price * 5 / 100
    const payAmmount = price - discount;
    console.log(payAmmount)
}
else {
    console.log(price)
}


if (age >= 13 && age < 40) {
    // 20% discount
    const discount = foodPrice * 20 / 100
    const payAmmount = foodPrice - discount;
    console.log(payAmmount)
}
else if (age >= 40 && age < 50) {
    // 10% discount
    const discount = foodPrice * 20 / 100
    const payAmmount = foodPrice - discount;
    console.log(payAmmount)
}
else if (age >= 50 && age < 60) {
    // 5% discount
    const discount = foodPrice * 20 / 100
    const payAmmount = foodPrice - discount;
    console.log(payAmmount)
}
else {
    console.log('free.')
}



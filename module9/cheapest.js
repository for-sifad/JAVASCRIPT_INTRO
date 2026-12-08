function cheaestPhone(phones) {
    let cheapestOne = phones[0];
    for (const phone of phones) {
        if (phone.price < cheapestOne.price) {
            cheapestOne = phone;
        };
    };
    return cheapestOne;
};

const phones = [
    { name: 'samsung', price: 30000 },
    { name: 'saomi', price: 25000 },
    { name: 'oppo', price: 18000 },
    { name: 'vivo', price: 12000 },
    { name: 'iPhone', price: 100000 }
];

const cheapestOne = cheaestPhone(phones);
console.log(cheapestOne);
function woodCost(chair, table, bed) {
    const perchairWood = 300;
    const perTableWood = 500;
    const perbedWood = 1000;

    const chairCost = chair * perchairWood;
    const tableCost = table * perTableWood;
    const bedCost = bed * perbedWood;

    const totalCost = chairCost + tableCost + bedCost;
    return totalCost;
};

const totalCost = woodCost(0, 0, 5);
console.log(totalCost);


function marketCost(shirt, pant, shoe) {
    const perShirtPrice = 300;
    const perPantPrice = 500;
    const perShoePrice= 900;

    const shirtPrice = shirt * perShirtPrice;
    const pantPrice = pant * perPantPrice;
    const shoePrice = shoe * perShoePrice;

    const totalCost = shirtPrice + pantPrice + shoePrice;
    return totalCost;
};

const totalPrice= marketCost(2, 1, 1)
console.log(totalPrice);
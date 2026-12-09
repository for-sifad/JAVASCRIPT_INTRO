// task 1: Find the lowest number in the array.
function lowestNum(array) {
    let lowestOne = array[0];
    for (const arr of array) {
        if (arr < lowestOne) {
            lowestOne = arr;
        };
    };
    return lowestOne;
};

const heights = [167, 190, 120, 165, 137];
const lowest = lowestNum(heights);
console.log(lowest);


// task 2: Find the friend with the smallest name.
function lowestFrind(array) {
    let lowestOne = array[0];
    for (const arr of array) {
        if (arr.length < lowestOne.length) {
            lowestOne = arr;
        };
    };
    return lowestOne;
};

const friends = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
const friend = lowestFrind(friends);
console.log(friend);


// task 3: Your task is to calculate the total budget required to buy electronics.
function calculateElectronicsBudget(laptop, tablet, mobile) {
    const laptopPrice = 35000;
    const tabletPrice = 15000;
    const mobilePrice = 20000;

    const totalLaptopPrice = laptop * laptopPrice;
    const totalTabletPrice = tablet * tabletPrice;
    const totalMobilePrice = mobile * mobilePrice;

    return totalLaptopPrice + totalTabletPrice + totalMobilePrice;
};

const total = calculateElectronicsBudget(3, 3, 6);
console.log(total);


// task 4: write a JavaScript function named findAveragePhonePrice that takes this array as input and returns the average price of phone.
function findAveragePhonePrice(array) {
    let priceArr = [];
    let sum = 0;
    for (const arr of array) {
        priceArr.push(arr.price);
        sum = sum + arr.price;
    };

    const arrayLength = priceArr.length;
    return sum / arrayLength;
};

const phones = [
    { model: "PhoneA", brand: "Iphone", price: 95000 },
    { model: "PhoneB", brand: "Samsung", price: 40000 },
    { model: "PhoneC", brand: "Oppo", price: 26000 },
    { model: "PhoneD", brand: "Nokia", price: 35000 },
    { model: "PhoneE", brand: "Iphone", price: 105000 },
    { model: "PhoneF", brand: "HTC", price: 48000 },
];
const avg = findAveragePhonePrice(phones);
console.log(avg);


// task 5: calculate is the total salary has to be provided by the company in a month.
function totalSalary(employees) {
    let totalSalary = 0;
    for (const employee of employees) {
        console.log(employee);
        const salayIncrement = employee.increment * employee.experience;
        const salary = employee.starting + salayIncrement;
        totalSalary = totalSalary + salary
    };
    return totalSalary;
};

const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];
const salary = totalSalary(employees);
console.log(salary);



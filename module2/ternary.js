const age = 17;
const isLeader = true;
let payment = 1000;
let price = 2000;

age >= 18 ? console.log('you can vote.') : console.log('ghuma ja!');

payment = isLeader === true ? 0 : payment + 100;
console.log(payment);


price = isLeader === true ? price >= 1000 ? price /2 : 0 : price;
console.log(price);
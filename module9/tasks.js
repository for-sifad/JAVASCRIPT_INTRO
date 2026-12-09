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

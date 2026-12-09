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

const heights2 = [167, 190, 120, 165, 137];
const lowest = lowestNum(heights2);
console.log(lowest);

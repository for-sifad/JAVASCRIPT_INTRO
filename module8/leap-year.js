// way 1
function isLeap(year) {
    if (year % 4 === 0) {
        return true;
    };
    return false;
};

const isLeapYear = isLeap(2400);
console.log(isLeapYear);


// way 2
function isLeapYears(year) {
    if (year % 100 !== 0 && year % 4 === 0) {
        return true;
    }
    else if (year % 400 === 0) {
        return true;
    };
    return false;
};

const leapYear = isLeapYears(2000);
console.log(leapYear);
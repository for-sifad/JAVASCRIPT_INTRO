function inchToFeet(inch) {
    const inchFraction = inch / 12;
    const inchNumber = parseInt(inchFraction);
    const remainingInch = inch % 12;
    const result = inchNumber + ' ft ' + remainingInch + ' inch.';
    return result;
}

const height = inchToFeet(64);
console.log(height);


function kiloMeterToMiles(kilometer){
    const miles = kilometer * 0.621371;
    return miles;
}

const miles = kiloMeterToMiles(10);
console.log(miles);


function milesToKiloMeters(miles){
    const kiloMeters = miles* 1.60934;
    return kiloMeters;
}

const kiloMeters = milesToKiloMeters(100);
console.log(kiloMeters/*  */);
// task 1: Write a function to convert temperature from Celsius to Fahrenheit.
function celToFahr(celsius) {
    const fahrenheit = (celsius * 1.8) + 32;
    return fahrenheit;
};

const fahrenheit = celToFahr(10);
console.log(fahrenheit);

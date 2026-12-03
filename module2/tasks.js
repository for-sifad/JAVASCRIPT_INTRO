/***
Free Drinks
    - Burger more than 500tk: free Coke
    - Else Coke: 30tk
*/

const burger = 500;

if (burger >= 500) {
    console.log('free coke.')
} else {
    console.log('30tk cashback.')
}



/*** 
BMI Calculator and Health Category
Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use nested if-else statements to determine the health category.
    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.
*/

const weight = 44;
const height = 1.65;

let BMI = (weight / (height * height)).toFixed(2);

if (BMI < 18.5) {
    console.log('you are underweight!')
}
else if (BMI >= 18.5 && BMI <= 24.9) {
    console.log('you are normal.')
}
else if (BMI >= 25 && BMI <= 29.9) {
    console.log('you are overweight.')
}
else{
    console.log('you are obses.')
}


/***
Grade Calculator
Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:
    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
    F: 0-59
***/

const score = 78;

if(score >= 90){
    console.log('A')
}
else if(score >=80  && score <= 89){
    console.log('B')
}
else if(score >=70  && score <= 79){
    console.log('C')
}
else if(score >=60  && score <= 69){
    console.log('D')
}
else{
    console.log('F')
}
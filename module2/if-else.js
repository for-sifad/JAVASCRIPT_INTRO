var age = 18;

// only if
if(age >= 18){
    console.log('You can vote.');
}

// if else
if(age >= 20){
    console.log('Your can ride in this event.');
}
else{
    console.log("you can't ride here.");
}

const salary = 25000;
const isBCS = true;
const height = 61;

if(salary > 2000){
    console.log('Su patro!')
}else{
    console.log('Please next one.')
}

if(salary > 20000 && height > 66){
    console.log('Su patro!')
}else{
    console.log('Please next one.')
}

if(salary > 25000 || height > 60){
    console.log('Esho mama kobul!')
}else{
    console.log('Vag tui mogbu.')
}

if(salary > 25000 || height > 70){
    console.log('Esho mama kobul!')
}else{
    console.log('Vag tui mogbu.')
}

// more and more condition
if(salary > 25000 || height > 70 || isBCS== true){
    console.log('My boy!')
}else{
    console.log('Ke tui?')
}

if(salary > 20000 && height > 60 || isBCS== true){
    console.log('My boy!')
}else{
    console.log('Ke tui?')
}

// complex condition
if((salary > 20000 && height > 70) || isBCS== true){
    console.log('amr 14 gusti raji!')
}else{
    console.log('Ke tui?')
}

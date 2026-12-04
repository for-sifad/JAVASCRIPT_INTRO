/**
1. Declare an array
- Declare an array with 5 elements containing fruits
- console log the 3rd index element
- change the value of the 2nd index element to jambura
- console log the final array
 */

const fruits = ["Apple", "Banana", "Cherry", "Mango", 'Orange'];

console.log(fruits[3]);
fruits[2]= 'jambura';
console.log(fruits);



/**
2. Add or remove elements
- Declare an array of 3 tourist destinations
- Add a new tourist destination to your tourist array
- Add two more to your array
- Remove the last tourist destination you have added
- display the final array as output
 */

const destinations = ['BoroStation', 'MiniCoxs', 'CoxsBazar'];

destinations.push('Shajek');
destinations.push('BnadorBon', 'LalBag');
destinations.pop();
console.log(destinations);



/**
3. Checking Array Membership with ‘includes’
Instructions:
- Create an array of books containing different book.
- Use the includes method to check if the array contains a javascript book.
- Print a message to the console indicating whether the element is present in the array or not.
 */

const books = ['Bangla', 'mathematics', 'English'];

if(books.includes('Javascripts')){
    console.log('Javascript book paisi.');
}
else{
    console.log('Javascript book nai.')
}



/**
4. Checking if it's an Array
Instructions:
- Create different variables, each containing either an array or a non-array value.
- Now use isArray to check if each variable is an array.
- Print a message to the console indicating whether each variable is an array or not.
 */
const friends = ['sifad', 'saiful', 'juthi', 'jidni'];
const iceCream = 'ro so go ll a';
const isBCS = true;

console.log(Array.isArray(friends));
console.log(Array.isArray(iceCream));
console.log(Array.isArray(isBCS));



/**
5. Combining Arrays
- Instructions:
- Create two arrays of your choice.
- Use the concat method to combine the two arrays into a new array.
- Print both the original arrays and the combined array using console.log().
*/

const num1 = [1, 2, 3, 4, 5];
const num2 = [6, 7, 8, 9, 10];

const num = num1.concat(num2);
console.log(num1, num2, num)
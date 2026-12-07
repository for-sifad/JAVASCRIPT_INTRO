const date = new Date();
console.log(date);

const date2 = new Date('2026-11-7');
console.log(date2);

const date3 = new Date(2026, 11, 7);
console.log(date2);

// to local
console.log(date.toLocaleDateString('en-US'));
console.log(date.toLocaleDateString('en-GB'));
console.log(date.toLocaleDateString('bn-BD'));

// methods
console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDate());
console.log(date.getDay());

// hours
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds());
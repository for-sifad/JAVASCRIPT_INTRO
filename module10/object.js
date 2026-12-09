const nayok = {
    name: 'shakib khan',
    id: 121,
    address: 'movie cinema',
    isSingle: true,
    friends: ['apu', 'razz', 'salman', 'aamir'],
    movies: [{ name: 'no.1', year: 2015, }, { name: 'king khan', year: 2018 }],
    act: function () {
        console.log('i am from object!')
    },
    car: {
        brand: 'tesla',
        price: 5000000,
        made: 2025,
        manufacturer: {
            name: 'tesla',
            ceo: 'elon mask',
            country: 'USA',
        }
    },
};

console.log(nayok);
console.log(nayok.friends);
console.log(nayok.car);

console.log(nayok.act);
nayok.act();
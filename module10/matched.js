const products = [
    { id: 1, name: 'xiami phone one night' },
    { id: 2, name: 'iPhone' },
    { id: 3, name: 'mac book air' },
    { id: 4, name: 'lenovo yoga laptop 2025' },
    { id: 5, name: 'dell inspiron laptop' },
    { id: 6, name: 'samsung phone note 7' },
    { id: 7, name: 'nokia old age phone' },
    { id: 8, name: 'one phone' },
];

function matchProduct(products, search) {
    let matches = [];
    for (const product of products) {
        if (product.name.toLowerCase().includes(search.toLowerCase())) {
            matches.push(product);
        };
    };
    return matches;
};

const matches = matchProduct(products, 'phone');
console.log(matches);
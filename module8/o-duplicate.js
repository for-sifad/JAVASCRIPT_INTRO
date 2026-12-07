const biriyaniKhor = ['sifad', 'jihad', 'abul', 'sifad', 'jihad', 'kabul'];

function noDuplicate(arr) {
    const unique = [];
    for (let elm of arr) {
        if (unique.includes(elm) === false) {
            unique.push(elm);
        };
    };
    return unique;
};

const unique = noDuplicate(biriyaniKhor);
console.log(unique);
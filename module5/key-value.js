const collage = {
    name: 'DPIC',
    age: 10,
    type: 'diploma',
    standard: [11, 12],
    exams: {
        times: '8 sems',
        exams: {
            times: ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eigth'],
            marks: 4,
        },
    },
};

// keys
const keys = Object.keys(collage);
console.log(keys);

// values
const values = Object.values(collage);
console.log(values);

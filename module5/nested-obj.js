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

collage.standard[1] = 11.5;
console.log(collage);

const marks = collage.exams.exams.marks;
console.log(marks);

delete collage.age;
console.log(collage);
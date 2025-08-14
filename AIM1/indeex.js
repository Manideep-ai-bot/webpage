const st = [
    { rn: 1, marks: [10, 12, 16] },
    { rn: 2, marks: [18, 16, 9] },
    { rn: 3, marks: [19, 17, 16] },
    { rn: 4, marks: [20, 18, 17] },
    { rn: 5, marks: [17, 19, 19] }
];

const avgMarksPerStudent = st.map(student => {
    const total = student.marks.reduce((acc, mark) => acc + mark, 0);
    const avg = total / student.marks.length;
    return { rn: student.rn,totalMarks: total, avgMarks: avg };
});

console.log("Toatl and Average marks per student:", avgMarksPerStudent);


const numSubjects = st[0].marks.length;

const totalMarksPerSubject = st.reduce((totals, student) => {
    student.marks.forEach((mark, idx) => {
        totals[idx] = (totals[idx] || 0) + mark;
    });
    return totals;
}, []);
const newtotal =totalMarksPerSubject;
const filetred_students =newtotal.filter(x=>x>30);

console.log("filterd data:",filetred_students);
console.log("Total Marks per subject:",totalMarksPerSubject);

const avgMarksPerSubject = totalMarksPerSubject.map(total => total / st.length);
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Fake data
let students = [
    { id: 1, name: 'Somsi', height: 160 },
    { id: 2, name: 'Somsak', height: 165 },
    { id: 3, name: 'SomO', height: 170 },
    { id: 4, name: 'Sommai', height: 172 },
    { id: 5, name: 'Somyai', height: 168 },
    { id: 6, name: 'Somsuang', height: 175 },
    { id: 7, name: 'Sompon', height: 178 },
    { id: 8, name: 'Somsuk', height: 162 }
];

// 1: Get all students
app.get('/api/students', (req, res) => {
    res.json(students);
});

app.get('/', (req, res) => {
    res.send('Hello, REST APIs!');
});

// 2: Get student by ID
app.get('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);

    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// 3: Create a new student
app.post('/api/students', (req, res) => {
    const newStudent = req.body;
    newStudent.id = students.length
        ? students[students.length - 1].id + 1
        : 1;

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 4: Update a student by ID
app.put('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex !== -1) {
        students[studentIndex] = { id: studentId, ...req.body };
        res.json(students[studentIndex]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// 5: Delete a student by ID
app.delete('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex !== -1) {
        const deletedStudent = students.splice(studentIndex, 1);
        res.json(deletedStudent[0]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}`);
});

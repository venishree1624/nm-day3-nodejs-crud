// Day 3 KT Task
const express = require("express");
const app = express();

app.use(express.json());

// Student data (in-memory)
let students = [
  { name: "Venishree", dept: "ECE", age: 20 },
  { name: "Anu", dept: "CSE", age: 21 },
  { name: "Bala", dept: "CSE", age: 20 },
];

// READ - Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// UPDATE by DEPARTMENT
app.put("/students/update/dept/:dept", (req, res) => {
  const dept = req.params.dept;

  students = students.map((student) =>
    student.dept === dept ? { ...student, ...req.body } : student,
  );

  res.send("Students updated by department");
});

// UPDATE by AGE
app.put("/students/update/age/:age", (req, res) => {
  const age = parseInt(req.params.age);

  students = students.map((student) =>
    student.age === age ? { ...student, ...req.body } : student,
  );

  res.send("Students updated by age");
});

// DELETE by DEPARTMENT
app.delete("/students/delete/dept/:dept", (req, res) => {
  const dept = req.params.dept;
  students = students.filter((student) => student.dept !== dept);
  res.send("Students deleted by department");
});

// DELETE by AGE
app.delete("/students/delete/age/:age", (req, res) => {
  const age = parseInt(req.params.age);
  students = students.filter((student) => student.age !== age);
  res.send("Students deleted by age");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

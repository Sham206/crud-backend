const express = require('express');
const app = express();
console.log("this page is running")
app.use(express.json());

let students = [];
let idCounter = 1;

app.post("/students",(req,res)=>{
    const { name , department } = req.body;
    const newStudent = {
        id:idCounter++,
        name,
        department
    };
    students.push(newStudent);
    res.json({
        message: "students added succesfully",
        data : newStudent
    });
});

app.put("/students/:id",(req,res)=>{
    const studentId = parseInt(req.params.id);
    const { name , department } = req.body;
    const student = students.find(s => s.id===studentId);
    if (!student){
        return res.status(404).json({
            message:"student not found"
        });
    }
    if (name) student.name = name;
    if (department) student.department = department;
    res.json({
        message:"student updated succesfully",
        data: student
    });
});
app.get("/students",(req,res)=>{git 
    res.json(students);
});

app.delete("/students/:id",(req,res)=>{
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id===studentId);
    if (!student){
        return res.status(404).json({
            message:"student not found"
        });
    }
    students.slice(studentId,1);
    res.json({
        message:"student deleted succesfully",
        data: student
    });
})

app.listen(3008,()=>{
    console.log("The server is running in the port 3000");
});


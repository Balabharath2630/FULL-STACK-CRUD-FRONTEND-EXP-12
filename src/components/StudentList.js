import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/StudentService";

function StudentList() {

const [students, setStudents] = useState([]);

useEffect(() => {
    loadStudents();
}, []);

const loadStudents = () => {
    getStudents().then((res) => {
        setStudents(res.data);
    });
};

const removeStudent = (id) => {
    deleteStudent(id).then(() => {
        loadStudents();
    });
};

return (

<div>

<h2>Student List</h2>

<table border="1">

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{
students.map((s) => (
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.course}</td>

<td>
<button onClick={() => removeStudent(s.id)}>Delete</button>
</td>

</tr>
))
}

</tbody>

</table>

</div>

);
}

export default StudentList;
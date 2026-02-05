import { useState } from "react";

function StudentAdmin() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [dept, setDept] = useState("");
  const [editId, setEditId] = useState(null);

  const addStudent = () => {
    if (!name || !roll || !dept) return;

    const newStudent = {
      id: Date.now(),
      name,
      roll,
      department: dept
    };

    setStudents([...students, newStudent]);
    clearForm();
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setRoll(student.roll);
    setDept(student.department);
  };

  const updateStudent = () => {
    setStudents(
      students.map((s) =>
        s.id === editId
          ? { ...s, name, roll, department: dept }
          : s
      )
    );
    clearForm();
  };

  const clearForm = () => {
    setName("");
    setRoll("");
    setDept("");
    setEditId(null);
  };

  return (
    <div className="container" style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h2>Student Administration System</h2>

      <input
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Roll Number"
        value={roll}
        onChange={(e) => setRoll(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Department"
        value={dept}
        onChange={(e) => setDept(e.target.value)}
      />
      <br /><br />

      {editId ? (
        <button onClick={updateStudent}>Update Student</button>
      ) : (
        <button onClick={addStudent}>Add Student</button>
      )}

      <hr />

      <h3>Student List</h3>

      {students.length === 0 && <p>No students added</p>}

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            <b>{s.name}</b> | {s.roll} | {s.department}
            <br />
            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentAdmin;

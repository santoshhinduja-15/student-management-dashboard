// Select elements
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const classInput = document.getElementById("className");
const tableBody = document.getElementById("studentTableBody");

// Load existing students on page load
document.addEventListener("DOMContentLoaded", loadStudents);

// Form submit event
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const roll = rollInput.value.trim();
    const className = classInput.value.trim();

    if (name === "" || roll === "" || className === "") {
        alert("Please fill all fields");
        return;
    }

    const student = {
        id: Date.now(),
        name,
        roll,
        className
    };

    addStudentToTable(student);
    saveStudent(student);
    form.reset();
});

// Add student row to table
function addStudentToTable(student) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.className}</td>
        <td>
            <button class="delete-btn" onclick="deleteStudent(${student.id})">
                Delete
            </button>
        </td>
    `;

    tableBody.appendChild(row);
}

// Save student to LocalStorage
function saveStudent(student) {
    let students = getStudentsFromStorage();
    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));
}

// Get students from LocalStorage
function getStudentsFromStorage() {
    let students = localStorage.getItem("students");
    return students ? JSON.parse(students) : [];
}

// Load students on refresh
function loadStudents() {
    const students = getStudentsFromStorage();
    students.forEach(addStudentToTable);
}

// Delete student
function deleteStudent(id) {
    let students = getStudentsFromStorage();
    students = students.filter(student => student.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    tableBody.innerHTML = "";
    loadStudents();
}
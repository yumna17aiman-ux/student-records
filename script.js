const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const id = document.getElementById("universityId").value.trim();
    const major = document.getElementById("major").value.trim();

    if (!name || !id || !major) return;

    const row = document.createElement("tr");

    [name, id, major].forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    studentList.appendChild(row);
    studentForm.reset();
});
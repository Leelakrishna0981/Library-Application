async function fetchStudents() {
    const resp = await fetch('/api/students');
    const students = await resp.json();
    const tbody = document.querySelector('#studentTable tbody');
    tbody.innerHTML = '';
    students.forEach(student => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${student.name}</td>
            <td>${student.className}</td>
            <td>${student.photo ? `<a href="${student.photo}" target="_blank">View</a>` : ''}</td>
            <td>${student.video ? `<a href="${student.video}" target="_blank">View</a>` : ''}</td>
            <td>
                <button onclick="editStudent(${student.id})">Edit</button>
                <button onclick="deleteStudent(${student.id})">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
}

document.getElementById('studentForm').onsubmit = async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    await fetch('/api/students', {
        method: 'POST',
        body: formData
    });
    form.reset();
    fetchStudents();
};

async function deleteStudent(id) {
    await fetch('/api/students/' + id, { method: 'DELETE' });
    fetchStudents();
}

fetchStudents();
async function fetchStudentsAndBooks() {
    const [studentsResp, booksResp] = await Promise.all([
        fetch('/api/students'), fetch('/api/books')
    ]);
    const students = await studentsResp.json();
    const books = await booksResp.json();
    const studentSelect = document.getElementById('studentSelect');
    const bookSelect = document.getElementById('bookSelect');
    studentSelect.innerHTML = students.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    bookSelect.innerHTML = books.map(b => `<option value="${b.id}">${b.name}</option>`).join('');
}

async function fetchLibraries() {
    const resp = await fetch('/api/libraries');
    const libraries = await resp.json();
    const tbody = document.querySelector('#libraryTable tbody');
    tbody.innerHTML = '';
    libraries.forEach(lib => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${lib.student.name}</td>
            <td>${lib.book.name}</td>
            <td>${lib.startDate}</td>
            <td>${lib.endDate}</td>
            <td>
                <button onclick="editLibrary(${lib.id})">Edit</button>
                <button onclick="deleteLibrary(${lib.id})">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
}

document.getElementById('libraryForm').onsubmit = async function(e) {
    e.preventDefault();
    const form = e.target;
    const library = {
        student: { id: form.studentId.value },
        book: { id: form.bookId.value },
        startDate: form.startDate.value,
        endDate: form.endDate.value
    };
    await fetch('/api/libraries', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(library)
    });
    form.reset();
    fetchLibraries();
};

async function deleteLibrary(id) {
    await fetch('/api/libraries/' + id, { method: 'DELETE' });
    fetchLibraries();
}

fetchStudentsAndBooks();
fetchLibraries();
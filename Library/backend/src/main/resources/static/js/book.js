async function fetchBooks() {
    const resp = await fetch('/api/books');
    const books = await resp.json();
    const tbody = document.querySelector('#bookTable tbody');
    tbody.innerHTML = '';
    books.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${book.name}</td>
            <td>${book.author}</td>
            <td>${book.publication}</td>
            <td>${book.year}</td>
            <td>
                <button onclick="editBook(${book.id})">Edit</button>
                <button onclick="deleteBook(${book.id})">Delete</button>
            </td>`;
        tbody.appendChild(tr);
    });
}

document.getElementById('bookForm').onsubmit = async function(e) {
    e.preventDefault();
    const form = e.target;
    const book = {
        name: form.name.value,
        author: form.author.value,
        publication: form.publication.value,
        year: form.year.value
    };
    await fetch('/api/books', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    });
    form.reset();
    fetchBooks();
};

async function deleteBook(id) {
    await fetch('/api/books/' + id, { method: 'DELETE' });
    fetchBooks();
}

fetchBooks();
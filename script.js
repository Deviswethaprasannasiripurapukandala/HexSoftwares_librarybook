let books = [];
let history = [];

function renderLibrary() {
    const search = document.getElementById('search').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const library = document.getElementById('library');
    library.innerHTML = '';

    books.filter(book => 
        (book.title.toLowerCase().includes(search)) &&
        (category === 'all' || book.category === category)
    ).forEach((book, idx) => {
        const bookDiv = document.createElement('div');
        bookDiv.innerHTML = `<strong>${book.title}</strong> by ${book.author} [${book.category}]
            <button onclick="borrowBook(${idx})">Borrow</button>`;
        library.appendChild(bookDiv);
    });
}

function renderHistory() {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';
    history.forEach(rec => {
        const item = document.createElement('li');
        item.textContent = ${rec.title} borrowed on ${rec.date};
        historyList.appendChild(item);
    });
}

function addBook() {
    document.getElementById('addBookPopup').style.display = 'block';
}

function closePopup() {
    document.getElementById('addBookPopup').style.display = 'none';
}

function saveBook() {
    const title = document.getElementById('bookTitle').value;
    const author = document.getElementById('bookAuthor').value;
    const category = document.getElement
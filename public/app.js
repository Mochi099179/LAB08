async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  const response = await fetch("/books");
  const books = await response.json();
  // TODO 14: render books into #book-list
  const bookList = document.getElementById("book-list");
  bookList.innerHTML = ""; // clear before rendering
}

window.addEventListener("DOMContentLoaded", loadBooks);

async function loadBooks() {
  const response = await fetch("/books");
  const books = await response.json();

  const bookList = document.getElementById("book-list");
  bookList.innerHTML = "";

  books.forEach(book => {
    const div = document.createElement("div");

    div.innerHTML = `
      ${book.bookNo}. ${book.bookName}
      <button onclick="deleteBook(${book.bookNo})">
        Delete
      </button>
    `;

    bookList.appendChild(div);
  });
}

async function deleteBook(bookNo) {
  await fetch(`/books/${bookNo}`, {
    method: "DELETE"
  });

  loadBooks();
}

async function searchBooks() {
  const keyword = document.getElementById("searchInput").value;

  const response = await fetch(`/books/search?q=${keyword}`);
  const books = await response.json();

  const bookList = document.getElementById("book-list");
  bookList.innerHTML = "";

  books.forEach(book => {
    const div = document.createElement("div");
    div.textContent = `${book.bookNo}. ${book.bookName}`;
    bookList.appendChild(div);
  });
}
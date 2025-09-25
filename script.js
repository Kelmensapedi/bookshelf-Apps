const Besar = () => {
  let books = [];

  function addNewBook(event) {
    event.preventDefault();

    const bookData = {
      id: +new Date(),
      title: document.getElementById("inputBookTitle").value,
      author: document.getElementById("inputBookAuthor").value,
      year: Number(document.getElementById("inputBookYear").value),
      isComplete: document.getElementById("inputBookIsComplete").checked,
    };
    books.push(bookData);
    document.dispatchEvent(new Event("bookChanged"));
  }

  const searchBooks = (event) => {
    event.preventDefault();
    const searchInput = document
      .getElementById("searchBookTitle")
      .value.toLowerCase();
    if (searchInput === "") {
      displayBooks(books);
      return;
    }

    const filteredBooks = books.filter((book) =>
      book.title.toLowerCase().includes(searchInput)
    );
    if (filteredBooks.length === 0) {
      console.log("Buku tidak ditemukan");
    } else {
      datatidak(searchInput);
      displayBooks(filteredBooks);
    }
  };

  const datatidak = (searchInput) => {
    const incompleteBookshelfList = document.getElementById(
      "incompleteBookshelfList"
    );
    const completeBookshelfList = document.getElementById(
      "completeBookshelfList"
    );
    incompleteBookshelfList.innerHTML = "";
    completeBookshelfList.innerHTML = "";
    const messageElement = document.createElement("p");
    messageElement.innerText = `Buku dengan judul "${searchInput}" tidak ditemukan.`;
    incompleteBookshelfList.appendChild(messageElement);
  };

  function removeBook(event) {
    event.preventDefault();
    const bookId = Number(event.target.id);
    books = books.filter((book) => book.id !== bookId);
    document.dispatchEvent(new Event("bookChanged"));
  }

  const displayBooks = (books) => {
    const incompleteBookshelfList = document.getElementById(
      "incompleteBookshelfList"
    );
    const completeBookshelfList = document.getElementById(
      "completeBookshelfList"
    );
    incompleteBookshelfList.innerHTML = "";
    completeBookshelfList.innerHTML = "";
    for (const book of books) {
      const bookElement = document.createElement("article");
      bookElement.classList.add("book_item");
      bookElement.innerHTML = `
        <h3>${book.title}</h3>
        <p>Penulis: ${book.author}</p>
        <p>Tahun: ${book.year}</p>
      `;
      const actionContainer = document.createElement("div");
      actionContainer.classList.add("action");

      if (book.isComplete) {
        const undoButton = document.createElement("button");
        undoButton.classList.add("green");
        undoButton.innerText = "Belum Selesai Dibaca";
        undoButton.addEventListener("click", () => {
          book.isComplete = false;
          document.dispatchEvent(new Event("bookChanged"));
        });
        actionContainer.appendChild(undoButton);
      } else {
        const completeButton = document.createElement("button");
        completeButton.classList.add("green");
        completeButton.innerText = "Selesai Dibaca";
        completeButton.addEventListener("click", () => {
          book.isComplete = true;
          document.dispatchEvent(new Event("bookChanged"));
        });
        actionContainer.appendChild(completeButton);
      }
      const deleteButton = document.createElement("button");
      deleteButton.classList.add("red");
      deleteButton.innerText = "Hapus Buku";
      deleteButton.id = book.id;
      deleteButton.addEventListener("click", (event) => {
        if (confirm("yakin mau dihapus")) {
          removeBook(event);
        }
        // removeBook(event);
        document.dispatchEvent(new Event("bookChanged"));
      });
      actionContainer.appendChild(deleteButton);
      bookElement.appendChild(actionContainer);
      if (book.isComplete) {
        completeBookshelfList.appendChild(bookElement);
      } else {
        incompleteBookshelfList.appendChild(bookElement);
      }
    }
  };

  const saveBooksToLocalStorage = (books) => {
    localStorage.setItem("books", JSON.stringify(books));
  };

  const init = () => {
    books = JSON.parse(localStorage.getItem("books")) || [];
    displayBooks(books);
    // Setup event listener untuk form
    let bookInput = document.querySelector("#inputBook");
    let searchInput = document.querySelector("#searchBook");
    searchInput.addEventListener("submit", searchBooks);
    bookInput.addEventListener("submit", addNewBook);
    document.addEventListener("bookChanged", () => {
      saveBooksToLocalStorage(books);
      displayBooks(books);
    });
  };
  document.addEventListener("DOMContentLoaded", init);
};

Besar();

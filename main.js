const myLibrary = [];

const container = document.querySelector(".main-container");
const newBtn = document.querySelector(".btn-new");

const closeBtn = document.querySelector(".btn-close");
const dialog = document.querySelector(".modal");
const addBtn = document.querySelector(".btn-add");

const removeBtn = document.querySelectorAll(".remove-btn");
const checkBtn = document.querySelectorAll(".check");

//user form get value
const nameInput = document.getElementById("book-name");
const authorInput = document.getElementById("author-name");
const pagesInput = document.getElementById("pages");
const readCheckbox = document.getElementById("read");

let editingBookId = null;

//The constrctor
function Book(name, author, pages, read, id) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id;
}

function addBookToLibrary(name, author, pages, read, id) {
  const book = new Book(name, author, pages, read, id);
  myLibrary.push(book);
}

//create a book
function createBookCard(book) {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book-div");
  bookDiv.setAttribute("data-id", book.id);
  const readStatus = book.read;

  bookDiv.innerHTML = `
        <button class="edit-btn">Edit</button>
        <h2>Book Card</h2>
        <h4><strong>Book Name : </strong>${book.name}</h4>
        <h4><strong>Author Name : </strong>${book.author}</h4>
        <h5><strong>Pages : </strong>${book.pages}</h5>
        <button class="check" style="background-color: ${
          readStatus === "Already Read" ? "green" : "red"
        };">${readStatus}</button>
        <button class="remove-btn">Remove</button>
    `;
  return bookDiv;
}

function renderLibrary() {
  container.innerHTML = "";
  myLibrary.forEach((book) => {
    container.appendChild(createBookCard(book));
  });
}

newBtn.addEventListener("click", () => {
  editingBookId = null;
  nameInput.value = "";
  authorInput.value = "";
  pagesInput.value = "";
  readCheckbox.checked = false;
  addBtn.textContent = "Add Book";
  dialog.showModal();
});
closeBtn.addEventListener("click", () => {
  dialog.close();
});

// Add book
addBtn.addEventListener("click", () => {
  if (
    nameInput.value === "" ||
    authorInput.value === "" ||
    pagesInput.value === ""
  ) {
    alert("Please fill in all fields");
    return;
  }
  const name = nameInput.value;
  const author = authorInput.value;
  const pages = pagesInput.value;
  const read = readCheckbox.checked ? "Already Read" : "Not Yet";

  if (editingBookId) {
    const bookIndex = myLibrary.findIndex((book) => book.id === editingBookId);
    if (bookIndex !== -1) {
      const updatedBook = new Book(name, author, pages, read, editingBookId);
      myLibrary[bookIndex] = updatedBook;
    }
  } else {
    const id = self.crypto.randomUUID();
    addBookToLibrary(name, author, pages, read, id);
  }
  renderLibrary();
  dialog.close();
  console.log(myLibrary);
});

// Card container select button
container.addEventListener("click", (e) => {
  const target = e.target;

  const bookDiv = target.closest(".book-div");
  if (!bookDiv) return;

  //identify the same id
  const bookId = bookDiv.getAttribute("data-id");
  const bookIndex = myLibrary.findIndex((book) => book.id === bookId);

  // Remove button
  if (target.classList.contains("remove-btn")) {
    myLibrary.splice(bookIndex, 1);
    bookDiv.remove();
  }

  // check box
  if (target.classList.contains("check")) {
    const book = myLibrary[bookIndex];
    if (book.read === "Not Yet") {
      book.read = "Already Read";
    } else {
      book.read = "Not Yet";
    }
    renderLibrary();
  }

  //edit logic
  if (target.classList.contains("edit-btn")) {
    const bookToEdit = myLibrary[bookIndex];

    editingBookId = bookId;
    addBtn.textContent = "Save Changes";

    //pre-fill input fields
    nameInput.value = bookToEdit.name;
    authorInput.value = bookToEdit.author;
    pagesInput.value = bookToEdit.pages;
    readCheckbox.checked = bookToEdit.read === "Already Read";

    dialog.showModal();
  }
});

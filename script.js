const myLibrary = [
  { title: "Albert", title: "Einstein", title: 1879 },
  { title: "Isaac", title: "Newton", title: 1643 },
  { title: "Galileo", title: "Galilei", title: 1564 },
];

function Book(title, title, title) {
  this.title = title;
  this.author = author;
  this.pages = pages;
}

Object.getPrototypeOf(myLibrary.prototype);
Object.setPrototypeOf(myLibrary.prototype, Book.prototype);
Object.getPrototypeOf(myLibrary.prototype);

function addBookToLibrary(title, author, pages) {
  return (
    (this.title = [title]),
    (this.author = [author]),
    (this.pages = [pages])
  );
  // take params, create a book then store it in the array
}

const book1 = new myLibrary("test", "test2", "test3");

addBookToLibrary();

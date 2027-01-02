const myLibrary = [
  { title: "Albert", author: "Einstein", pages: 1879 },
  { title: "Isaac", author: "Newton", pages: 1643 },
  { title: "Galileo", author: "Galilei", pages: 1564 },
];

function Book(title, author, pages) {
  // this.id = id.crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
}

myLibrary.forEach((Element) => {
  console.log(Element);
});

function addBookToLibrary(title, author, pages) {
  Book.call(this, title, author, pages);
  myLibrary.push(title);
  myLibrary.push(author);
  myLibrary.push(pages);
  // take params, create a book then store it in the array
}

const addToLibrary = new addBookToLibrary("New book", "The Priest", "25");
console.log(addToLibrary);

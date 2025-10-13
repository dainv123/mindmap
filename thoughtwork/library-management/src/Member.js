export class Member {
  constructor(name, email, type = 'Regular') {
    this.name = name;
    this.email = email;
    this.type = type;
    this.borrowedBooks = [];
  }

  // TODO: Implement methods
  // - borrowBook(book)
  // - returnBook(book)
  // - getBorrowedBooks()
  // - canBorrowMore()
}
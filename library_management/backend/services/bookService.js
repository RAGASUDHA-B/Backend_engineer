
const repository = require("../repositories/bookRepository");

// Add a new book
const createBook = async (book) => {

    // Validate required fields
    if (
        !book.bookId ||
        !book.bookName ||
        !book.author
    ) {
        throw new Error("Book details are required");
    }

    // Validate total copies
    const totalCopies = Number(book.totalCopies);

    if (!Number.isInteger(totalCopies) || totalCopies <= 0) {
        throw new Error("Total copies must be a positive integer");
    }

    return await repository.addBook({
        ...book,
        totalCopies
    });
};

// Get all books
const getBooks = async () => {
    return await repository.getAllBooks();
};

// Get book by ID
const getBookById = async (bookId) => {

    if (!bookId) {
        throw new Error("Book ID is required");
    }

    return await repository.getBookById(bookId);
};

module.exports = {
    createBook,
    getBooks,
    getBookById
};

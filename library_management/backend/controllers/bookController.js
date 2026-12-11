
const service = require("../services/bookService");

// Add a new book
const addBook = async (req, res) => {
    try {
        const book = await service.createBook(req.body);

        res.status(201).json({
            message: "Book added successfully",
            book
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all books
const getBooks = async (req, res) => {
    try {
        const books = await service.getBooks();

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get book by ID
const getBookById = async (req, res) => {
    try {
        const book = await service.getBookById(req.params.bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addBook,
    getBooks,
    getBookById
};

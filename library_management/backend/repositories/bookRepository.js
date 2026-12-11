
const pool = require("../config/db");

const addBook = async (book) => {
    const { bookId, bookName, author, totalCopies } = book;

    const query = `
        INSERT INTO books
        (book_id, book_name, author, total_copies, available_copies)
        VALUES ($1, $2, $3, $4, $4)
        RETURNING *
    `;

    const values = [bookId, bookName, author, totalCopies];

    const result = await pool.query(query, values);

    return result.rows[0];
};

const getAllBooks = async () => {
    const result = await pool.query(
        "SELECT * FROM books ORDER BY book_id"
    );

    return result.rows;
};

const getBookById = async (bookId) => {
    const result = await pool.query(
        "SELECT * FROM books WHERE book_id = $1",
        [bookId]
    );

    return result.rows[0];
};

module.exports = {
    addBook,
    getAllBooks,
    getBookById
};

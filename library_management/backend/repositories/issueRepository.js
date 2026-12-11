const pool = require("../config/db");

const limits = {
    1: 2,
    2: 4,
    3: 6
};

// Issue a book
const issueBook = async (issue) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Lock student row
        const studentResult = await client.query(
            `SELECT * FROM students
             WHERE student_id = $1
             FOR UPDATE`,
            [issue.studentId]
        );

        if (studentResult.rows.length === 0) {
            throw new Error("Student not found");
        }

        const student = studentResult.rows[0];

        // Lock book row
        const bookResult = await client.query(
            `SELECT * FROM books
             WHERE book_id = $1
             FOR UPDATE`,
            [issue.bookId]
        );

        if (bookResult.rows.length === 0) {
            throw new Error("Book not found");
        }

        const book = bookResult.rows[0];

        // Check active borrowing limit
        const activeResult = await client.query(
            `SELECT COUNT(*) AS count
             FROM book_issues
             WHERE student_id = $1
             AND return_date IS NULL`,
            [issue.studentId]
        );

        const activeBooks = Number(activeResult.rows[0].count);
        const maxBooks = limits[student.year];

        if (activeBooks >= maxBooks) {
            throw new Error(
                `Student has reached the maximum limit of ${maxBooks} books`
            );
        }

        // Check available copies
        if (book.available_copies <= 0) {
            throw new Error("No copies of this book are available");
        }

        // Insert issue record
        const insertResult = await client.query(
            `INSERT INTO book_issues
             (student_id, book_id, issue_date, due_date)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                issue.studentId,
                issue.bookId,
                issue.issueDate,
                issue.dueDate
            ]
        );

        // Decrease available copies
        await client.query(
            `UPDATE books
             SET available_copies = available_copies - 1
             WHERE book_id = $1`,
            [issue.bookId]
        );

        await client.query("COMMIT");

        return insertResult.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

// Get all issues with student and book details
const getAllIssues = async () => {
    const result = await pool.query(
        `SELECT
            i.issue_id,
            i.student_id,
            s.student_name,
            s.department,
            s.year,
            i.book_id,
            b.book_name,
            i.issue_date,
            i.due_date,
            i.return_date,
            i.renewal_count
         FROM book_issues i
         JOIN students s ON i.student_id = s.student_id
         JOIN books b ON i.book_id = b.book_id
         ORDER BY i.issue_id DESC`
    );

    return result.rows;
};

// Renew a book
const renewBook = async (issueId) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const issueResult = await client.query(
            `SELECT * FROM book_issues
             WHERE issue_id = $1
             FOR UPDATE`,
            [issueId]
        );

        if (issueResult.rows.length === 0) {
            throw new Error("Issue record not found");
        }

        const issue = issueResult.rows[0];

        if (issue.return_date) {
            throw new Error("Returned books cannot be renewed");
        }

        const result = await client.query(
            `UPDATE book_issues
             SET due_date = due_date + INTERVAL '15 days',
                 renewal_count = renewal_count + 1
             WHERE issue_id = $1
             RETURNING *`,
            [issueId]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

// Return a book
const returnBook = async (issueId) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const issueResult = await client.query(
            `SELECT * FROM book_issues
             WHERE issue_id = $1
             FOR UPDATE`,
            [issueId]
        );

        if (issueResult.rows.length === 0) {
            throw new Error("Issue record not found");
        }

        const issue = issueResult.rows[0];

        if (issue.return_date) {
            throw new Error("This book has already been returned");
        }

        // Mark as returned
        const result = await client.query(
            `UPDATE book_issues
             SET return_date = CURRENT_DATE
             WHERE issue_id = $1
             RETURNING *`,
            [issueId]
        );

        // Increase available copies
        await client.query(
            `UPDATE books
             SET available_copies = available_copies + 1
             WHERE book_id = $1`,
            [issue.book_id]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

module.exports = {
    issueBook,
    getAllIssues,
    renewBook,
    returnBook
};
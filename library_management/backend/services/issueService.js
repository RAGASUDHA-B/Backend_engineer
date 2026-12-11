const repository = require("../repositories/issueRepository");

const isValidDate = (date) => {
    if (typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return false;
    }

    const parsed = new Date(`${date}T00:00:00.000Z`);

    return !Number.isNaN(parsed.getTime()) &&
        parsed.toISOString().slice(0, 10) === date;
};

const issueBook = async (issue) => {
    const { studentId, bookId, issueDate } = issue;

    if (!studentId || !bookId || !issueDate) {
        throw new Error("Student ID, Book ID and issue date are required");
    }

    if (!isValidDate(issueDate)) {
        throw new Error("Issue date must be a valid YYYY-MM-DD date");
    }

    const date = new Date(`${issueDate}T00:00:00.000Z`);

    date.setUTCDate(date.getUTCDate() + 15);

    const dueDate = date.toISOString().slice(0, 10);

    return repository.issueBook({
        studentId,
        bookId,
        issueDate,
        dueDate
    });
};

const getIssues = async () => {
    return repository.getAllIssues();
};

const renewBook = async (issueId) => {
    if (!Number.isInteger(Number(issueId)) || Number(issueId) <= 0) {
        throw new Error("Invalid issue ID");
    }

    return repository.renewBook(Number(issueId));
};

const returnBook = async (issueId) => {
    if (!Number.isInteger(Number(issueId)) || Number(issueId) <= 0) {
        throw new Error("Invalid issue ID");
    }

    return repository.returnBook(Number(issueId));
};

module.exports = {
    issueBook,
    getIssues,
    renewBook,
    returnBook
};
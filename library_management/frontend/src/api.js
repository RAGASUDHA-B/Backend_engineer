const BASE_URL = "http://localhost:5000/api";

const request = async (endpoint, options = {}) => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const responseText = await response.text();

    let data = {};

    try {
        data = responseText ? JSON.parse(responseText) : {};
    } catch {
        data = { message: responseText };
    }

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed with status ${response.status}`
        );
    }

    return data;
};

// STUDENTS
export const getStudents = () =>
    request("/students");

export const addStudent = (student) =>
    request("/students", {
        method: "POST",
        body: JSON.stringify(student)
    });

// BOOKS
export const getBooks = () =>
    request("/books");

export const addBook = (book) =>
    request("/books", {
        method: "POST",
        body: JSON.stringify(book)
    });

// BOOK ISSUES
export const getIssues = () =>
    request("/issues");

export const issueBook = (issue) =>
    request("/issues", {
        method: "POST",
        body: JSON.stringify(issue)
    });

// RENEW BOOK
export const renewBook = (issueId) =>
    request(`/issues/${issueId}/renew`, {
        method: "PATCH"
    });

// RETURN BOOK
export const returnBook = (issueId) =>
    request(`/issues/${issueId}/return`, {
        method: "PATCH"
    });
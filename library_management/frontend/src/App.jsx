import React, { useEffect, useState } from "react";

import {
    getStudents,
    addStudent,
    getBooks,
    addBook,
    getIssues,
    issueBook,
    renewBook,
    returnBook
} from "./api";

function App() {
    const [students, setStudents] = useState([]);
    const [books, setBooks] = useState([]);
    const [issues, setIssues] = useState([]);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [student, setStudent] = useState({
        studentId: "",
        studentName: "",
        department: "",
        year: "1"
    });

    const [book, setBook] = useState({
        bookId: "",
        bookName: "",
        author: "",
        totalCopies: ""
    });

    const [issue, setIssue] = useState({
        studentId: "",
        bookId: "",
        issueDate: new Date().toLocaleDateString("en-CA")
    });

    // Load all data from backend
    const loadData = async () => {
        try {
            const [studentData, bookData, issueData] = await Promise.all([
                getStudents(),
                getBooks(),
                getIssues()
            ]);

            setStudents(
                Array.isArray(studentData)
                    ? studentData
                    : studentData.students || []
            );

            setBooks(
                Array.isArray(bookData)
                    ? bookData
                    : bookData.books || []
            );

            setIssues(
                Array.isArray(issueData)
                    ? issueData
                    : issueData.issues || []
            );

        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Add student
    const handleStudentSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            await addStudent({
                ...student,
                year: Number(student.year)
            });

            setMessage("Student added successfully");

            setStudent({
                studentId: "",
                studentName: "",
                department: "",
                year: "1"
            });

            await loadData();

        } catch (err) {
            setError(err.message);
        }
    };

    // Add book
    const handleBookSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            await addBook({
                ...book,
                totalCopies: Number(book.totalCopies)
            });

            setMessage("Book added successfully");

            setBook({
                bookId: "",
                bookName: "",
                author: "",
                totalCopies: ""
            });

            await loadData();

        } catch (err) {
            setError(err.message);
        }
    };

    // Issue book
    const handleIssueSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            await issueBook({
                studentId: issue.studentId,
                bookId: issue.bookId,
                issueDate: issue.issueDate
            });

            setMessage("Book issued successfully");

            setIssue({
                studentId: "",
                bookId: "",
                issueDate: new Date().toLocaleDateString("en-CA")
            });

            await loadData();

        } catch (err) {
            setError(err.message);
        }
    };

    // Renew book
    const handleRenew = async (issueId) => {
        setMessage("");
        setError("");

        try {
            await renewBook(issueId);

            setMessage("Book renewed successfully");

            await loadData();

        } catch (err) {
            setError(err.message);
        }
    };

    // Return book
    const handleReturn = async (issueId) => {
        setMessage("");
        setError("");

        try {
            await returnBook(issueId);

            setMessage("Book returned successfully");

            await loadData();

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Library Management System</h1>

            {message && <p>{message}</p>}
            {error && <p style={{ color: "red" }}>Error: {error}</p>}

            <hr />

            {/* STUDENT REGISTRATION */}
            <h2>1. Add Student</h2>

            <form onSubmit={handleStudentSubmit}>
                <input
                    type="text"
                    placeholder="Student ID"
                    value={student.studentId}
                    onChange={(e) =>
                        setStudent({ ...student, studentId: e.target.value })
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Student Name"
                    value={student.studentName}
                    onChange={(e) =>
                        setStudent({ ...student, studentName: e.target.value })
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Department"
                    value={student.department}
                    onChange={(e) =>
                        setStudent({ ...student, department: e.target.value })
                    }
                    required
                />

                <select
                    value={student.year}
                    onChange={(e) =>
                        setStudent({ ...student, year: e.target.value })
                    }
                >
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                </select>

                <button type="submit">Add Student</button>
            </form>

            <h3>Student Details</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Year</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((s) => (
                        <tr key={s.student_id}>
                            <td>{s.student_id}</td>
                            <td>{s.student_name}</td>
                            <td>{s.department}</td>
                            <td>{s.year}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <hr />

            {/* BOOK REGISTRATION */}
            <h2>2. Add Book</h2>

            <form onSubmit={handleBookSubmit}>
                <input
                    type="text"
                    placeholder="Book ID"
                    value={book.bookId}
                    onChange={(e) =>
                        setBook({ ...book, bookId: e.target.value })
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Book Name"
                    value={book.bookName}
                    onChange={(e) =>
                        setBook({ ...book, bookName: e.target.value })
                    }
                    required
                />

                <input
                    type="text"
                    placeholder="Author"
                    value={book.author}
                    onChange={(e) =>
                        setBook({ ...book, author: e.target.value })
                    }
                    required
                />

                <input
                    type="number"
                    placeholder="Total Copies"
                    min="1"
                    value={book.totalCopies}
                    onChange={(e) =>
                        setBook({ ...book, totalCopies: e.target.value })
                    }
                    required
                />

                <button type="submit">Add Book</button>
            </form>

            <h3>Book Details</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Book ID</th>
                        <th>Book Name</th>
                        <th>Author</th>
                        <th>Total Copies</th>
                        <th>Available Copies</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((b) => (
                        <tr key={b.book_id}>
                            <td>{b.book_id}</td>
                            <td>{b.book_name}</td>
                            <td>{b.author}</td>
                            <td>{b.total_copies}</td>
                            <td>{b.available_copies}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <hr />

            {/* ISSUE BOOK */}
            <h2>3. Issue Book</h2>

            <form onSubmit={handleIssueSubmit}>
                <label>Student:</label>

                <select
                    value={issue.studentId}
                    onChange={(e) =>
                        setIssue({ ...issue, studentId: e.target.value })
                    }
                    required
                >
                    <option value="">Select Student</option>

                    {students.map((s) => (
                        <option
                            key={s.student_id}
                            value={s.student_id}
                        >
                            {s.student_id} - {s.student_name}
                        </option>
                    ))}
                </select>

                <label>Book:</label>

                <select
                    value={issue.bookId}
                    onChange={(e) =>
                        setIssue({ ...issue, bookId: e.target.value })
                    }
                    required
                >
                    <option value="">Select Book</option>

                    {books
                        .filter((b) => Number(b.available_copies) > 0)
                        .map((b) => (
                            <option
                                key={b.book_id}
                                value={b.book_id}
                            >
                                {b.book_id} - {b.book_name}
                            </option>
                        ))}
                </select>

                <label>Issue Date:</label>

                <input
                    type="date"
                    value={issue.issueDate}
                    onChange={(e) =>
                        setIssue({ ...issue, issueDate: e.target.value })
                    }
                    required
                />

                <button type="submit">Issue Book</button>
            </form>

            <hr />

            {/* ISSUE DETAILS */}
            <h2>4. Book Issue Details</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Issue ID</th>
                        <th>Student</th>
                        <th>Book</th>
                        <th>Issue Date</th>
                        <th>Due Date</th>
                        <th>Return Date</th>
                        <th>Renewal Count</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {issues.map((i) => (
                        <tr key={i.issue_id}>
                            <td>{i.issue_id}</td>

                            <td>
                                {i.student_name || i.student_id}
                            </td>

                            <td>
                                {i.book_name || i.book_id}
                            </td>

                            <td>
                                {i.issue_date
                                    ? String(i.issue_date).slice(0, 10)
                                    : ""}
                            </td>

                            <td>
                                {i.due_date
                                    ? String(i.due_date).slice(0, 10)
                                    : ""}
                            </td>

                            <td>
                                {i.return_date
                                    ? String(i.return_date).slice(0, 10)
                                    : "Not returned"}
                            </td>

                            <td>{i.renewal_count}</td>

                            <td>
                                {!i.return_date && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => handleRenew(i.issue_id)}
                                        >
                                            Renew
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleReturn(i.issue_id)}
                                        >
                                            Return
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <hr />

            <button type="button" onClick={loadData}>
                Refresh Data
            </button>
        </div>
    );
}

export default App;
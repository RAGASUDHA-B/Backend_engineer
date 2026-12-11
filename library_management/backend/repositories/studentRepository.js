const pool = require("../config/db");

const addStudent = async (student) => {

    const { studentId, studentName, department, year } = student;

    const query = `
        INSERT INTO students
        (student_id, student_name, department, year)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;

    const values = [studentId, studentName, department, year];

    const result = await pool.query(query, values);

    return result.rows[0];
};

const getAllStudents = async () => {

    const result = await pool.query(
        "SELECT * FROM students ORDER BY student_id"
    );

    return result.rows;
};

module.exports = {
    addStudent,
    getAllStudents
};
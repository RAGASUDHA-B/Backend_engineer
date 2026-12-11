
const repository = require("../repositories/studentRepository");

const createStudent = async (student) => {
    if (!student.studentId || !student.studentName || !student.department) {
        throw new Error("Student details are required");
    }

    if (![1, 2, 3].includes(Number(student.year))) {
        throw new Error("Year must be 1, 2 or 3");
    }

    return await repository.addStudent({
        ...student,
        year: Number(student.year)
    });
};

const getStudents = async () => {
    return await repository.getAllStudents();
};

module.exports = {
    createStudent,
    getStudents
};

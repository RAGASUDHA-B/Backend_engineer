
const service = require("../services/studentService");

const addStudent = async (req, res) => {
    try {
        const student = await service.createStudent(req.body);

        res.status(201).json({
            message: "Student added successfully",
            student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const getStudents = async (req, res) => {
    try {
        const students = await service.getStudents();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addStudent,
    getStudents
};

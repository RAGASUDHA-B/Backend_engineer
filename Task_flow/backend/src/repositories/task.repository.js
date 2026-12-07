//responsible for communicating with the database
const pool = require("../config/db");

const getAllTasks = async () => {
    const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id"
    );

    return result.rows;
};

module.exports = {
    getAllTasks
};



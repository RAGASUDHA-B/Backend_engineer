//responsible for communicating with the database
const pool = require("../config/db");

const getAllTasks = async () => {
    const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id"
    );

    return result.rows;
};

const getTaskById=async(id)=>{
    const result=await pool.query(
        "Select *from tasks where id=$1",[id]
    );
    return result.rows[0];
};

module.exports = {
    getAllTasks,getTaskById
};



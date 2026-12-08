const taskService = require("../services/task.service");
const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        console.error("Error fetching tasks:", error.message);
        res.status(500).json({
            success: false,
            message: "Failed to fetch tasks"
        });
    }
};

const getTaskById=async(req,res)=>{
    try{
        const id=req.params.id;
        const task=await taskService.
    }
}

module.exports = {
    getAllTasks
};

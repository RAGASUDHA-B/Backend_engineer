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
        const task=await taskService.getTaskById(id);
        if(!task){
            return res.status(404).json({
                success:false,
                message:"task not found"
            });}
            res.status(200).json({
                success:true,
                data:task
            });
        
    }catch(error){
        console.error("error fetching task",error.message);
        res.status(500).json({
            success:false,
            message:"Failed to fetch task"
        });
    }
}

const createTask=async(req,res)=>{
    try{
        const{user_id,title,description,priority,status}=req.body;
        console.log("Received task data:", req.body);
        if(!user_id || !title){
            return res.status(400).json({
                success:false,
                message:"user_id and title are required"
            });
        }
        const task=await taskService.createTask({
            user_id,
            title,
            description,
            priority,
            status
        });
        res.status(201).json({
            success:true,
            message:"task created successfully",
            data:task
        });
    }
    catch(error){
        console.error("error creating task:",error.message);
        res.status(500).json({
            success:false,
            message:"failed to create a task"
        });
    }
};


const updateTask=async(req,res)=>{
    try{
        const id=req.params.id;
        const {title,description,priority,status}=req.body;

        if(!title || !priority || !status){
            return res.status(400).json({
                success:false,
                message:"Title,priority and status are required"
            });
        }

        const task=await taskService.updateTask(id,{
title,description,priority,status
        });

        if(!task){
            return res.status(404).json({
                success:false,
                message:"task not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"task updated successfully",
            data:task
        });
    }
    catch(error){
        console.error("error updating task:",error.message);
        res.status(500).json({
            success:false,
            message:"Failed to update task"
        });
    }
};

const deleteTask=async(req,res)=>{
    try{
        const id=req.params.id;
        const task=await taskService.deleteTask(id);

        if(!task){
            return res.status(404).json({
                success:false,
                message:"Task not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"task deleted successfully",
            data:task
        });
    }
    catch(error){
        console.error("error deleting task:",error.message);
        res.status(500).json({
            success:false,
            message:"Failed to delete task"
        });
    }
};

module.exports = {
    getAllTasks,getTaskById,createTask,updateTask,deleteTask
};

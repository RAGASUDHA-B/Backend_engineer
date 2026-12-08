// handles business logic . receives data from the reopository and decides what the application should do with it
const taskRepository=require("../repositories/task.repository");
const getAllTasks=async()=>{
    const tasks=await taskRepository.getAllTasks();
    return tasks;
};

const getTaskById=async(id)=>{
    const task=await taskRepository.getTaskById(id);
    return task;
};

const createTask=async(task)=>{
    return await taskRepository.createTask(task);
};

const updateTask=async(id,task)=>{
    return await taskRepository.updateTask(id,task);
};

const deleteTask=async(id)=>{
    return await taskRepository.deleteTask(id);
};

module.exports={
    getAllTasks,getTaskById,createTask,updateTask ,deleteTask
};
// handles business logic . receives data from the reopository and decides what the application should do with it
const taskRepository=require("../repositories/taskRepository");
const getAllTasks=async()=>{
    const tasks=await taskRepository.getAllTasks();
    return tasks;
};
module.exports={
    getAllTasks
};
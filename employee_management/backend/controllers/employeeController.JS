const service=require("../services/employeeService");

const getEmployees =async(req,res)=>{
    try{
        const employees=await service.getEmployee();
        res.status(200).json(employees);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

const addEmployee =async(req,res)=>{
    try{
        const employee=await service.createEmployee(req.body);

        res.status(201).json({
            message:"Employee saved successfully",
            employee
        });
    }catch(error){
        res.status(400).json({
            message:error.message
        });
    }
};

module.exports={
    getEmployees,addEmployee
};
import feeService from "../services/feeService.js";
import feeRepository from "../repositories/feeRepository.js";


async function createFee(req,res){
    try{
        const calculatedData=feeService.calculatefee(req.body);
        const saveData=await feeRepository.createFee(calculatedData);

        return res.status(201).json({
            message:"created successfullly",
            data:saveData
        });
    }
    catch(error){
        const statusCode=error.statusCode || 400
        return res.status(statusCode).json({
            message:error.message
        });
    }
} 

async function getAllFees(req,res){
    try{
        const data=await feeRepository.getAllFees();
        return res.status(200).json({
            message:"fetched successfully",
            data:data
        });

    }
    catch(error){
        const statuscode=error.statusCode || 400;
        res.status(statuscode).json({
            message:"cannot be fetched server issues"
        });
    }
}

async function getFeeById(req,res){
    try{
        const id=req.params.id;
        const data=await feeRepository.getFeeById(id);

        if(!data){
            return res.status(404).json(
                {
                    message:"id not found"
                }
            );
        }
        return res.status(200).json({
            message:"fetch by id successfully fetched",
            data:data
        });
    }
    catch(error){
        res.status(500).json({
            message:"cannot got server issue",
        });
    }
}

export default {
    createFee,
    getAllFees,
    getFeeById
};
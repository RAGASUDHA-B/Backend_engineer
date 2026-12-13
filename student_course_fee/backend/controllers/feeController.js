import * as feeService from "../services/feeService.js";

import{
    createFee as saveFee,
    getAllFees,
    getFeeById as findFeeById
}from "../repositories/feeRepository.js";

import AppError from "../utils/AppError.js";

async function createFee(req,res){
    const calculatedData=feeService.calculateFee(req.body);
    const savedData=await saveFee(calculatedData);

    res.status(201).json({
        success:true,
        message:"student fee created successfully",
        data:savedData
    });
}

async function getAllFeeRecords(req,res){
    const fees=await getAllFees();
    res.status(200).json({
        success:true,
        data:fees
    });
}

async function getFeeRecordById(req,res){
    const id=Number(req.params.id);

    if(!Number.isInteger(id) || id<=0){
        throw new AppError("Invalid fee Id",422);
    }
    const fee=await findFeeById(id);
    if(!fee){
        throw new AppError("student fee record not found",404);
    }
    res.status(200).json({
        success:true,
        data:fee
    });
}

export default {createFee,getAllFeeRecords,getFeeRecordById};
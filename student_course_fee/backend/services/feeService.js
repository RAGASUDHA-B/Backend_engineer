import FeeCalculation from "./feeCalculationService.js";
import feeRepository from "../repositories/feeRepository.js";
import AppError from "../utils/AppError.js";

async function createStudentFee(data) {
    const calculatedData = FeeCalculation.calculateFee(data);

    return await feeRepository.createFee(calculatedData);
}

async function getStudentFees() {
    return await feeRepository.getAllFees();
}

async function getStudentFeeById(id) {
    const fee = await feeRepository.getFeeById(id);

    if (!fee) {
        throw new AppError("Student fee record not found", 404);
    }

    return fee;
}

async function updateStudentFee(id, data) {
    const calculatedData = FeeCalculation.calculateFee(data);

    const updatedFee = await feeRepository.updateFee(id, calculatedData);

    if (!updatedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return updatedFee;
}

async function deleteStudentFee(id) {
    const deletedFee = await feeRepository.deleteFee(id);

    if (!deletedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return deletedFee;
}

export default {
    createStudentFee,getStudentFees,getStudentFeeById,updateStudentFee,deleteStudentFee
};
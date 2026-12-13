import {
    calculateFee
} from "./feeCalculationService.js";

import {
    createFee as saveFee,
    getAllFees,
    getFeeById as findFeeById,
    updateFee as updateFeeRecord,
    deleteFee as deleteFeeRecord
} from "../repositories/feeRepository.js";

import AppError from "../utils/AppError.js";

export async function createStudentFee(data) {
    const calculatedData = calculateFee(data);

    return await saveFee(calculatedData);
}

export async function getStudentFees() {
    return await getAllFees();
}

export async function getStudentFeeById(id) {
    const fee = await findFeeById(id);

    if (!fee) {
        throw new AppError("Student fee record not found", 404);
    }

    return fee;
}

export async function updateStudentFee(id, data) {
    const calculatedData = calculateFee(data);

    const updatedFee = await updateFeeRecord(id, calculatedData);

    if (!updatedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return updatedFee;
}

export async function deleteStudentFee(id) {
    const deletedFee = await deleteFeeRecord(id);

    if (!deletedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return deletedFee;
}
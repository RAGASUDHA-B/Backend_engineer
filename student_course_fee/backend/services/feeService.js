import FeeCalculation from "./feeCalculationService.js";
import feeRepository from "../repositories/feeRepository.js";
import AppError from "../utils/AppError.js";

async function create(data) {
    const calculatedData = FeeCalculation.calculateFee(data);

    return await feeRepository.create(calculatedData);
}

async function list() {
    return await feeRepository.list();
}

async function get(id) {
    const fee = await feeRepository.get(id);

    if (!fee) {
        throw new AppError("Student fee record not found", 404);
    }

    return fee;
}

async function update(id, data) {
    const calculatedData = FeeCalculation.calculateFee(data);

    const updatedFee = await feeRepository.update(id, calculatedData);

    if (!updatedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return updatedFee;
}

async function deleterecord(id) {
    const deletedFee = await feeRepository.deleterecord(id);

    if (!deletedFee) {
        throw new AppError("Student fee record not found", 404);
    }

    return deletedFee;
}

export default {
    create,list,get,update,deleterecord
};
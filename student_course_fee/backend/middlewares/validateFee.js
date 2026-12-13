import {
    validateFee as checkFee,
    validateFeeId as checkFeeId
} from "../validators/feeValidator.js";

export function validateFee(req, res, next) {
    try {
        checkFee(req.body);
        next();
    } catch (error) {
        next(error);
    }
}

export function validateFeeId(req, res, next) {
    try {
        checkFeeId(req, res, next);
    } catch (error) {
        next(error);
    }
}
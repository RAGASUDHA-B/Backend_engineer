import feeValidator from "../validators/feeValidator.js";

function validateFee(req, res, next) {
    try {
        feeValidator.validateFee(req.body);
        next();
    } catch (error) {
        next(error);
    }
}

function validateFeeId(req, res, next) {
    try {
        feeValidator.validateFeeId(req.params.id);
        next();
    } catch (error) {
        next(error);
    }
}

export default {validateFee,validateFeeId};
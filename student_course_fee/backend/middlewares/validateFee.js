import {validateFee} from "../validators/feeValidator.js";

export function validateFeeMiddleware(req,res,next){
    try{
        validateFee(req.body);
        next();
    }catch(error){
        next(error);
    }
}
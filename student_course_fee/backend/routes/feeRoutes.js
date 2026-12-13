import express from "express";
import feeController from "../controllers/feeController.js";
import validate from "../middlewares/validateFee.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/",validate.validateFee,asyncHandler(feeController.createFee));
router.get("/", asyncHandler(feeController.getAllFeeRecords));
router.get("/:id", validate.validateFeeId,asyncHandler(feeController.getFeeRecordById));
router.put("/:id",validate.validateFeeId,validate.validateFee,asyncHandler(feeController.updateFee));
router.delete("/:id",validate.validateFeeId,asyncHandler(feeController.deleteFee));

export default router;
import express from "express";
import feeController from "../controllers/feeController.js";
import validateFeeMiddleware from "../middlewares/validateFee.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/", validateFeeMiddleware,asyncHandler(feeController.createFee));
router.get("/", asyncHandler(feeController.getAllFeeRecords));
router.get("/:id", asyncHandler(feeController.getFeeRecordById));
router.put("/:id",asyncHandler(feeController.updateFee));
router.delete("/:id",asyncHandler(feeController.deleteFee));

export default router;
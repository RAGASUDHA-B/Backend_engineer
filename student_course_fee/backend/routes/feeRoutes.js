import express from "express";
import feeController from "../controllers/feeController.js";
import validate from "../middlewares/validateFee.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/",validate.validateFee,asyncHandler(feeController.create));
router.get("/", asyncHandler(feeController.list));
router.get("/:id", validate.validateFeeId,asyncHandler(feeController.get));
router.put("/:id",validate.validateFeeId,validate.validateFee,asyncHandler(feeController.update));
router.delete("/:id",validate.validateFeeId,asyncHandler(feeController.deleterecord));

export default router;
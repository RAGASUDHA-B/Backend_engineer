import express from "express";
import {
    createFee,
    getAllFeeRecords,
    getFeeRecordById
} from "../controllers/feeController.js";

import { asyncHandler } from "../middlewares/asyncHandler.js";

const router = express.Router();

router.post("/", asyncHandler(createFee));
router.get("/", asyncHandler(getAllFeeRecords));
router.get("/:id", asyncHandler(getFeeRecordById));

export default router;
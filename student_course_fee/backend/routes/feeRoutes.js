const express=require("express");
const router=express.Router();

const feeController=require("../controllers/feeController");

router.post("/",feeController.createFee);
router.get("/",feeController.getAllFees);
router.get("/:id",feeController.getFeeById);

module.exports=router;
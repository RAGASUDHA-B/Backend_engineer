import feeservice from "../services/feeService.js";

async function createFee(req,res){
    const fee=await feeservice.createStudentFee(req.body);

    res.status(201).json({
        success:true,
        message:"Student fee created successfully",
        data:fee
    });
}

async function getAllFees(req,res){
    const fees=await feeservice.getStudentFees();
    res.status(200).json({
        success:true,
        message:"student fee records fetched successfully",
        data:fees
    });
}

async function getFeeById(req,res){
    const id=Number(req.params.id);
    const fee=await feeservice.getStudentFeeById(id);
    res.status(200).json({
        success:true,
        message:"student fee record fetched successfully",
        data:fee
    });
}

async function updateFee(req,res){
    const id=Number(req.params.id);
    const fee=await feeservice.updateStudentFee(id,req.body);
    res.status(200).json({
        success:true,
        message:"student fee updated successfully",
        data:fee
    });
}
export default{
    createFee,getAllFees,getFeeById,updateFee
};
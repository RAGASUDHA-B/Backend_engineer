import feeservice from "../services/feeService.js";

async function create(req,res){
    const fee=await feeservice.create(req.body);

    res.status(201).json({
        success:true,
        message:"Student fee created successfully",
        data:fee
    });
}

async function list(req,res){
    const fees=await feeservice.list();
    res.status(200).json({
        success:true,
        message:"student fee records fetched successfully",
        data:fees
    });
}

async function get(req,res){
    const id=Number(req.params.id);
    const fee=await feeservice.get(id);
    res.status(200).json({
        success:true,
        message:"student fee record fetched successfully",
        data:fee
    });
}

async function update(req,res){
    const id=Number(req.params.id);
    const fee=await feeservice.update(id,req.body);
    res.status(200).json({
        success:true,
        message:"student fee updated successfully",
        data:fee
    });
}

async function deleterecord(req,res){
    const id=Number(req.params.id);
    const fee=await feeService.deleterecord(id);
    res.status(200).json({
        success:true,
        message:"Student fee deleted successfully",
        data:fee
    });
}
export default{
    create,list,get,update,deleterecord
};


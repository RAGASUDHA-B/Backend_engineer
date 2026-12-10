const authService=require("../services/auth.service");

const register=async (req,res)=>{
    try{
        const{name,email,password}=req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"name,email and password are required"
            });
        }
        const user=await authService.registerUser(
            name,email,password
        );
        return res.status(201).json({
            success:true,
            message:"registered successfully",
            data:user
        });
    }
    catch(error){
        if(error.message==="Email already registered"){
            return res.status(409).json({
                success:false,
                message:error.message
            });
        }
        console.error("registration error",error.message);
        return res.status(500).json({
            success:false,
            message:"Registration failed"
        });
    }
};

module.exports={
    register
};
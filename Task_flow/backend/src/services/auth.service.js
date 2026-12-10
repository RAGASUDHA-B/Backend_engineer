const bcrypt=require("bcrypt");
const userRepository=require("../repositories/user.repository");
const jwt=require("jsonwebtoken");

const registerUser=async(name,email,password)=>{
    const existingUser=await userRepository.findUserByEmail(email);

    if(existingUser){
        throw new Error("email already registered");
    }
    const passwordHash=await bcrypt.hash(password,10);

    const newUser=await userRepository.createUser(
        name,email,passwordHash
    );
    return newUser;
};

const loginUser=async(email,password)=>{
    const user=await userRepository.findUserByEmail(email);

    if(!user){
        throw new Error("Invalid email or password");
    }

    const isPasswordValid=await bcrypt.compare(
        password,user.password_hash
    );

    if(!isPasswordValid){
        throw new Error("Invalid email or password");
    }

    const token=jwt.sign(
        {
            id:user.id,
            email:user.email
        },
        process.env.JWT_SECRET,
        {
            expiresIn:process.env.JWT_EXPIRES_IN || "1d"
        }
    );
    return {
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email
        }
    };
};

module.exports={
    registerUser,loginUser
};
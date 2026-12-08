const bcrypt=require("bycrypt");
const userRepository=require("../repositories/user.repository");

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

module.exports={
    registerUser
};
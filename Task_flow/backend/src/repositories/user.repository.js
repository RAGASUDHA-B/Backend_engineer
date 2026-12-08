const pool=require("../config/db");

const findUserByEmail=async(email)=>{
    const result=await pool.query(
        "select*from users where email=$1",
        [email]
    );
    return result.rows[0];
};

const createUser=async(name,email,passwordHash)=>{
    const result=await pool.query(
        `insert into users (name,email,password_hash)
        values($1,$2,$3) returning id,name,email,created_at`,[name,email,passwordHash]

    );
    return result.rows[0];
};

module.exports={
    findUserByEmail,createUser
};
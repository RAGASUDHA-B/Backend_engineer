require("dotenv").config();
const app=require("./app");
const pool=require("./config/db");


const PORT=process.env.PORT || 5000;

//testing the database

pool.query("select now()").then((result)=>{  //select now return current database server time
    console.log("postgresql connected");
    console.log("database time:",result.rows[0].now);
    
    app.listen(PORT,()=>{
        console.log(`server running on port ${PORT}`);
    });
}).catch((error)=>{
    console.log("database connection failed: ",error.message);
});


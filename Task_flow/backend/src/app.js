const express=require("express")
const pool=require("./config/db");
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("welcome to taskflow backend!");
});

app.get("/api/health",(req,res)=>{
    res.json({
        message:"task flow api is running",
        status:"success"
    });
});

app.get("/api/db-health",async(req,res)=>{
    try{
        const result=await pool.query("SELECT NOW()");
        res.json({
            status:"success",
            database:"connected",
            time:result.rows[0].now
        });
    }
    catch(error){
        console.error("Database Connection error:",error.message);
        res.status(500).json({
            status:"error",

            message:"database connection failed"
        });
    }
});
module.exports=app;

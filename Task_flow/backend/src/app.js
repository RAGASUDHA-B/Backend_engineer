const express=require("express")
const pool=require("./config/db");
const taskRoutes=require("./routes/task.routes");
const authRoutes=require("./routes/auth.routes");

const app=express();
app.use(express.json());


app.use("/api/tasks",taskRoutes);
app.use("/api/auth",authRoutes);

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

app.get("/api/test/:id",(req,res)=>{
    res.json({
        type:"route parameter",
        taskId:req.params.id
    });
});

app.get("/api/search",(req,res)=>{
    res.json({
        type:"query parameter",
        priority:req.query.priority,
        stats:req.query.status
    });
});

module.exports=app;

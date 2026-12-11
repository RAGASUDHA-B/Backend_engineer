const express=require("express");
const cors=require("cors");

const employeeRoutes= require("./routes/employeeRoutes");
const app=express();

// middleware

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("employee management api is running");
});

app.use("/api/employees",employeeRoutes);

module.exports=app;


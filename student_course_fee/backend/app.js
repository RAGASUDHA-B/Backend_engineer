const express=require("express");
const cors=require("cors");

require("dotenv").config();
const feeRoutes=require("./routes/feeRoutes");
const app=express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server running on api perfectly");
});
app.use("/api/fees",feeRoutes);

module.exports=app;
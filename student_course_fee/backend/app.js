import express from "express";
import cors from "cors";
import feeRoutes from "./routes/feeRoutes.js"
import {errorHandler} from "./middlewares/errorHandler.js";

const app=express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("server running on api perfectly");
});
app.use("/api/fees",feeRoutes);
app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Api route not founc"
    });
});
app.use(errorHandler);

export default app;
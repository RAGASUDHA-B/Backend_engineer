import express from "express";
import cors from "cors";
import feeRoutes from "./routes/feeRoutes.js"

import requestLogger from "./middlewares/requestLogger.js";
import rateLimiter from "./middlewares.rateLimiter.js";
import {errorHandler} from "./middlewares/errorHandler.js";

const app=express();


//global middleware
app.use(requestLogger);
app.use(cors());
app.use(express.json());

//rateLimiting
app.use(rateLimiter({
    windowMs:15*60*1000,
    maxRequests:100
}));

app.get("/",(req,res)=>{
    res.send("server running on api perfectly");
});


//application routes
app.use("/api/fees",feeRoutes);


//nnot found handler
app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Api route not founc"
    });
});

//centralized error handler (always last)
app.use(errorHandler);

export default app;
import express from "express"
import dotenv from "dotenv"
import { ENV } from "./lib/env.js";


const app = express();


app.get('/' , (req , res)=>{
    res.status(200).json({"message":"success from backend 111111111"})
})

app.listen(ENV.PORT,()=>{
    console.log(`server is running on port ${ENV.PORT}`);
})
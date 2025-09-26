const express = require('express');
// const { dirname } = require('path');
const {m1,m2}=require("./middleware/firstmiddleware")


const app = express();
app.use(express.static(__dirname+"/public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(m1)
app.use(m2)
app.get("/health",(req,res)=>{
    console.log("running controlller function");
    res.json({
        status:"ok",
        message:"sever running okay"
    })
})

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.listen(3021,()=>{
    console.log("server started at http://localhost:3021");
})

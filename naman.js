const express = require('express')
const app = express()
// app.get ('/' , (req ))

app.get("/which ",(req,res)=>{
    let videoId= req.query.v;
    res.send("id got it")

})
app.get ("/watch" , (req,res)=> {
    let videoId= req.query.v;
    let nId = req.query.n;
    res.send("id got it "+ "videoId" + "nId")
})

app.get ("/watch/:v", (req,res)=>{
    console.log(req.paframs.v)
    res.send("got it !!!!!")
    

});
app.listen(3000 ,function(){
    console.log("server started")
})
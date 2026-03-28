const express = require("express");
const app = express();


app.use(express.urlencoded({extended:true}))
app.get("/data",(req,res)=>{
    res.send("sample data")
})

app.listen(3000,()=>{
    console.log("app is running on port 3000")
})
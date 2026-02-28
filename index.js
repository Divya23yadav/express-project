const express=require("express")
const app=express()
app.use(express.json())

app.get("/",(req,res)=>{//http://localhost:3000/
    res.send({status:1,msg:"home page api"})
})
app.get('/news',(req,res)=>{
    res.send({status:1,msg:"home page news api"})
})
app.get("/products",(req,res)=>{
    res.send({status:1,msg:"home page product api"})
})
app.post("/login",(req,res)=>{
    console.log(req.body)
    res.send({status:1,msg:"home page login api",bodydata:req.body,querydata:req.query})
})


app.listen("3000")


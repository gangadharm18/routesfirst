const express=require('express')
const app=express()

app.listen(3000,()=>{
    console.log("listening server 3000")
})
app.use((req,res,next)=>{
    console.log(`${req.method} request made to${req.url}`)
    next();
})
app.get('/',(req,res)=>{
    res.send("<h1>Welcome home</h1>")
})
app.get('/categories',(req,res)=>{
    
    res.json({ message: "Here is list of all categories" });
})
app.post('/categories',(req,res)=>{
  
    res.json({ message: "A new catogory has been created" });
})
app.get('/products',(req,res)=>{
    
    res.json({ message: "Here is list of all products" });
})
app.post('/products',(req,res)=>{
  
    res.json({ message: "A new product has been added" });
})
app.use((req,res)=>{
    res.status(404).send("<h1>404 - Page Not Found</h1>")
})
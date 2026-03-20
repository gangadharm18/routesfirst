const express=require('express')
const app=express()

app.listen(3000,()=>{
    console.log("listening server 3000")
})
app.get('/',(req,res)=>{
    res.send("<h1>Welcome home</h1>")
})

app.get('/orders',(req,res)=>{
   
    res.json({ message: "Here is your Orders" });

})
app.post('/orders',(req,res)=>{
    
    res.json({ message: "A new order has been created" });
})
app.get('/users',(req,res)=>{
    
    res.json({ message: "Here is list of users" });
})
app.post('/users',(req,res)=>{
  
    res.json({ message: "A new user has been added" });
})

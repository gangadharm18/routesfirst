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
app.get('/users/:username',(req,res)=>{
    const username=req.params.username;
    const role=req.query.role;
    res.send(`Welcome ${username} your role is ${role}`)
})
app.use((req,res)=>{
    res.status(404).send("<h1>404 - Page Not Found</h1>")
})

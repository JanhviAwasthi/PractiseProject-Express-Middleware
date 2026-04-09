const express=require("express");
const morgan=require("morgan");
const app=express();
const port=3000;
const users=[
    {id:1,name:"John Doe",email:"john.doe@example.com",role:"admin"},
    {id:2,name:"Jane Smith",email:"jane.smith@example.com",role:"user"},
    {id:3,name:"Alice Johnson",email:"alice.johnson@example.com",role:"user"}
];
app.use(express.json());
app.use(morgan("dev"));

app.use((req,res,next)=>{
    const time=new Date().toLocaleTimeString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next();
});

app.get("/users",(req,res)=>{
    res.json(users);
});
const adminAuthMiddleware=(req,res,next)=>{
    const isAdmin=false;
    if(!isAdmin){
        return res.json({message:"Access denied. Admins only."});
    }
    next();
};

app.get('/admin',adminAuthMiddleware,(req,res)=>{
    res.json({message:"Welcome to the admin panel!"});
});
app.listen(port,()=>{
    console.log(`Server is running on port http://localhost:${port}`);
});
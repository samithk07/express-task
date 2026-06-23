const express=require("express");


const app=express();

app.use(express.json());

let users=[];

app.post("/users",(req,res)=>{
    
    const {name,email,username}=req.body;

    const newUsers={
        id:users.length+1,
        name,
        email,
        username
    };

    users.push(newUsers);
  console.log(users)

    res.json({
        message:"User Created",
        user:newUsers,name
    });
});


app.get("/users",(req,res)=>{
    res.json(users);
});

app.get("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);

    const user=users.find(u=> u.id===id);
 
    if(!user){
        return res.json({message:"User Not Found"})
    }

    res.json(user);


});

app.put("/users/:id",(req,res)=>{

    const id=parseInt(req.params.id);

    const user=users.find(u=>u.id===id)

    if(!user){
        return res.json({message:"user nt found"});

    }

    const {name,email,username}=req.body;

    if(name) user.name=name;    
    if(email) user.email=email;
    if(username) user.username=username;

    res.json({
        message:"User Updated",
        user:user
    })
});


app.delete("/users/:id",(req,res)=>{
    const id=parseInt(req.params.id);

     users=users.filter(user=>user.id !==id)

     res.json({
        message:"user deleted",

     });
    
})



app.listen(3000,()=>{
    console.log("Server is running 3000")
})
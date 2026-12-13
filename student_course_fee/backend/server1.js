/*const http=require("http");
const server=http.createServer((rea,res)=>{
    res.writeHead(200,{
        "consten-type":"text/html"
    });
    res.write("<h1>Welcome to nodejs backend</h1>");
    res.end();
});

server.listen(5000,()=>{
    console.log("server running on the port 5000");
});*/


/*const express=require("express");
const app=express();
app.get("/student",(req,res)=>{
    res.json({
        name:"ragaudha",
        age:20,
        mark:100
    });
});
app.listen(5000,()=>{
    console.log("server running on the port 5000");
});*/

const express=require("express");
const app=express();
app.use(express.json());
app.post("/student",(req,res)=>{
    const name=req.body.name;
    const age=req.body.age;
    const mark=req.body.mark;
    res.json({
        message:"student details recieved",
        name:name,
        age:age,
        mark:mark
    });
});
app.listen(5000,()=>{
    console.log("server running on the port 5000");
});
 




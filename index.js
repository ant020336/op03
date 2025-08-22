import express from "express";

const app = express();

app.get("/", (req, res)=>{
  res.send("首頁 git");
});

app.get("/anna", (req, res)=>{
       res.send("anna 的首頁"); 
});


app.listen(3005, ()=>{});

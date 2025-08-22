import express from "express";

const app = express();

app.get("/", (req, res)=>{
  res.send("首頁 git");
});

app.listen(3005, ()=>{});

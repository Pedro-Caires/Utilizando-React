const express = require("express");
const app = express();

const Port = 5001;

app.get("/teste",(rec,res)=>{
    res.send("Olá servidor teste OK")
})

app.get("/sistema", (req,res)=>{
    res.send("Seja Bem vindo ao sistema")
})

app.get("/sobre", (req,res)=>{
    res.send("Página Sobre") 
})

app.listen(Port, ()=>{
    console.log(`Servidor Rodando http://localhost:${Port}`)
})

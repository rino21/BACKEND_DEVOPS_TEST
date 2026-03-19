const express = require("express");
require("dotenv").config();
const db = require("./config/db");

const app = express()

const PORT = 3000

app.get("/api", (req, res)=>{
    res.json("BIENVENUE SUR L'ESSAIE DEVOPS !");
})

app.get("/api/devops", (req, res)=>{
    res.json("FELICITATION DEVOPS RAMAMINIRINA Victorino Merci !");
})


app.get("/api/etudiant", async(req, res)=>{
    try {
        const sql = "SELECT * FROM etudiant;";
        const response = await db.query(sql)
        res.json(response);
    } catch (error) {
        console.log(error)
    }
})
app.listen(PORT, ()=> console.log("app run on : http://localhost:" + PORT));
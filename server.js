const express = require("express");
const { characters } = require("./char");
const { validateaddchar } = require("./validations/addvalidation");
const { addcontroller } = require("./controllers/addcontroller");
const app = express();
app.use(express.json())

app.get('/getcharacters',(req,res)=>{
res.status(200).json(characters)
})
app.post('/addnewcharacter',validateaddchar,addcontroller)
app.listen(8900,()=>{
    console.log("server running at port 8900");
})
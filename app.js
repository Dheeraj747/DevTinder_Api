const express = require("express");

const app = express();

app.use((req,res)=>{
    res.send("HIIII")
})

app.listen(3000,()=>{
    console.log('Server is listening on 3000')
});
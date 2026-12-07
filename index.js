import express from "express";

const app = express();
const PORT = 3000;

app.use = express.json();

//Routes



//Server
app.listen(3000, () => {
    console.log("server running on port 3000");
})

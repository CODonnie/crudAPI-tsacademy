import express from "express";
//import connectDb from "./config/ConnectDb.js";
import productRoute from "./route/product.route.js"

const app = express();
const PORT = 3000;
//connectDb();

app.use(express.json());

//Routes
app.use("/api", productRoute);


//Server
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
})

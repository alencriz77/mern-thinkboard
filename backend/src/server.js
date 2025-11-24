import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"

import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001
const __dirname = path.resolve()


//middleware
if(process.env.NODE_ENV !== "production"){
    app.use(
    cors({
        origin: "http://localhost:5173",
    })
);
}

app.use(express.json());
app.use(rateLimiter);

//our simple custom middleware
/*
app.use((req, res, next) =>{
    console.log(`Req method is ${req.method} & URL is ${req.url}`);
    next();
});

*/
app.use("/api/notes", notesRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")));

app.get("*",(req, res) =>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"));
});
}



connectDB().then(() => {
    app.listen(PORT, () =>{
    console.log("Server Started on PORT:", PORT);
});
});



//What is an Endpoint
//An endpoint is a combination of a URL + HTTP method that lets the 
//client to interact with a specfic resource

// mongodb+srv://alencriz96_db_user:2DtS36I25bj3iRbc@cluster0.009jmsi.mongodb.net/?appName=Cluster0
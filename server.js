require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/membershipDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

/* API Routes */
app.use("/api/auth", authRoutes);

/* Serve frontend files */
app.use(express.static(path.join(__dirname,"client")));

/* Open auth page by default */
app.get("/",(req,res)=>{
res.sendFile(path.join(__dirname,"client","auth.html"));
});

const PORT = 5000;

app.listen(PORT, ()=>{
console.log("Server running on port "+PORT);
});
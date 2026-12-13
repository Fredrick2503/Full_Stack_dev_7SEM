const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL,{}).then(()=> console.log("Connected to Mongodb !")).catch(err => console.error(err));

const taskSchema = new mongoose.Schema({
    task:String,
    status:Boolean
})

const Task = mongoose.model("Task", taskSchema);

app.get("/",async(req,res)=>{
    const tasks = await Task.find();
    res.status(200).json(tasks);
})

app.post("/",async(req,res)=>{
    const newTask = new Task(req.body);
    await newTask.save();
    res.status(201).json(newTask);
})

app.delete("/:id", async(req,res)=>{
    const task = Task.findByIdAndDelete(req.params.id);
    res.status(200).json(task);
})

app.listen(5000,()=>console.log("Server is running on port 5000"));
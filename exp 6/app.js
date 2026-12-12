require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => console.log("DB Connected"));

const Task = mongoose.model("Task", {
    title: String,
    description: String,
    status: { type: String, default: "Pending" }
});

app.get("/tasks", async (req, res) =>
    res.json(await Task.find())
);

app.post("/tasks", async (req, res) =>
    res.status(201).json(await Task.create(req.body))
);

app.put("/tasks/:id", async (req, res) =>
    res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }))
);

app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(3000, () =>
    console.log("Server Running at http://localhost:3000")
);
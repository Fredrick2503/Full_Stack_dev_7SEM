
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => console.log("Database Connected"))
    .catch(err => console.log(err));

// Import Model
const Contact = require("./model");

// GET - Get contact by ID
app.get("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact)
            return res.status(404).json({ message: "Contact not found" });

        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST - Create contact
app.post("/api/contacts", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone)
            return res.status(400).json({ message: "All fields required" });

        const contact = await Contact.create({ name, email, phone });

        res.status(201).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT - Update contact
app.put("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!contact)
            return res.status(404).json({ message: "Contact not found" });

        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE - Delete contact
app.delete("/api/contacts/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact)
            return res.status(404).json({ message: "Contact not found" });

        res.status(200).json({ message: "Contact deleted", contact });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");


dotenv.config();
const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/mydatabase";

const app = express();
app.use(cors());
app.use(express.json());


const BookSchema = new mongoose.Schema({
    title:{
        type: String,
        required : [true,"Title is required"]
    },
    author:{
        type:String,
        required:[true,"NKN autho yaro bvr"]
    },
    stock:{
        type:Number,
        required:[true,"Free agi kodthiya nayi kudhi"]
    },
    price:{
        type:Number,
        required:[true,"Free agi kodthiya nayi kudhi"]
    }
})

const Book = mongoose.model("Book",BookSchema);

const connectDB = async ()=>{
    try{
        const conn= await mongoose.connect(MONGO_URL,{});
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        console.log("Database Name:", conn.connection.name);
        console.log("Database Host:", conn.connection.host);
    }
    catch(err){
        consloe.error(err);
    }
};

connectDB();


const bookRouter = express.Router();

bookRouter.get("/", async(req,res)=>{
    res.status(200).json(await Book.find());
})

bookRouter.post("/",async (req,res)=>{
    try{
        const book = new Book(req.body);
        res.status(201).json(await book.save());
    }
    catch(err){
        res.status(400).json(err);
    }
})
 
bookRouter.delete("/:id",async(req,res)=>{
    try{
        const book =  await Book.findByIdAndDelete(req.params.id);
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        res.status(200).json({message:"Book deleted successfully"});
    }
    catch(err){
        res.status(500).json(err);
    }
})

app.use("/api/books",bookRouter);


app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})
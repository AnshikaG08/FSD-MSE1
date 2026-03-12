const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Book = require("./models/book.model");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ---------------- ROOT ROUTE ---------------- */

app.get("/", (req,res)=>{
 res.send("Library Management API Running 🚀");
});

/* ---------------- ADD BOOK ---------------- */

app.post("/books", async (req,res,next)=>{
 try{

  const book = await Book.create(req.body);

  res.status(201).json(book);

 }
 catch(err){
  next(err);
 }
});

/* ---------------- GET ALL BOOKS ---------------- */

app.get("/books", async (req,res,next)=>{
 try{

  const books = await Book.find();

  res.status(200).json(books);

 }
 catch(err){
  next(err);
 }
});

/* ---------------- SEARCH BOOK ---------------- */

app.get("/books/search", async (req,res,next)=>{
 try{

  const title = req.query.title;

  const books = await Book.find({
   title:{$regex:title,$options:"i"}
  });

  res.status(200).json(books);

 }
 catch(err){
  next(err);
 }
});

/* ---------------- GET BOOK BY ID ---------------- */

app.get("/books/:id", async (req,res,next)=>{
 try{

  const book = await Book.findById(req.params.id);

  if(!book){
   return res.status(404).json({message:"Book not found"});
  }

  res.status(200).json(book);

 }
 catch(err){
  next(err);
 }
});

/* ---------------- UPDATE BOOK ---------------- */

app.put("/books/:id", async (req,res,next)=>{
 try{

  const book = await Book.findByIdAndUpdate(
   req.params.id,
   req.body,
   {new:true}
  );

  if(!book){
   return res.status(404).json({message:"Book not found"});
  }

  res.status(200).json(book);

 }
 catch(err){
  next(err);
 }
});

/* ---------------- DELETE BOOK ---------------- */

app.delete("/books/:id", async (req,res,next)=>{
 try{

  const book = await Book.findByIdAndDelete(req.params.id);

  if(!book){
   return res.status(404).json({message:"Book not found"});
  }

  res.status(200).json({message:"Book deleted"});

 }
 catch(err){
  next(err);
 }
});

/* ---------------- GLOBAL ERROR MIDDLEWARE ---------------- */

app.use((err,req,res,next)=>{

 console.error(err);

 res.status(err.status || 500).json({
  success:false,
  message: err.message || "Internal Server Error"
 });

});

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
 console.log(`Server running on port ${PORT}`);
});
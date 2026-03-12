const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Book = require("./models/book.model");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ---------------- ADD BOOK ---------------- */

app.post("/books", async (req,res)=>{
 try{

  const book = await Book.create(req.body);

  res.status(201).json(book);

 }
 catch(err){
  res.status(400).json({error:err.message});
 }
});

/* ---------------- GET ALL BOOKS ---------------- */

app.get("/books", async (req,res)=>{
 try{

  const books = await Book.find();

  res.status(200).json(books);

 }
 catch(err){
  res.status(500).json({error:err.message});
 }
});

/* ---------------- SEARCH BOOK ---------------- */

app.get("/books/search", async (req,res)=>{
 try{

  const title = req.query.title;

  const books = await Book.find({
   title:{$regex:title,$options:"i"}
  });

  res.status(200).json(books);

 }
 catch(err){
  res.status(500).json({error:err.message});
 }
});
/* ---------------- GET BOOK BY ID ---------------- */

app.get("/books/:id", async (req,res)=>{
 try{

  const book = await Book.findById(req.params.id);

  if(!book){
   return res.status(404).json({message:"Book not found"});
  }

  res.status(200).json(book);

 }
 catch(err){
  res.status(500).json({error:err.message});
 }
});

/* ---------------- UPDATE BOOK ---------------- */

app.put("/books/:id", async (req,res)=>{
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
  res.status(500).json({error:err.message});
 }
});

/* ---------------- DELETE BOOK ---------------- */

app.delete("/books/:id", async (req,res)=>{
 try{

  const book = await Book.findByIdAndDelete(req.params.id);

  if(!book){
   return res.status(404).json({message:"Book not found"});
  }

  res.status(200).json({message:"Book deleted"});

 }
 catch(err){
  res.status(500).json({error:err.message});
 }
});



app.listen(process.env.PORT, ()=>{
 console.log("Server running on port 5000");
});
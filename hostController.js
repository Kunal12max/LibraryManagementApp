const mongodb =require('mongodb')
const mongoose =require('mongoose')
const book =require('../model/booksschema')
exports.addBook =async(req,res)=>{
    try{
        const { bookName, author, page, availability, issue } =req.body;
        const newBook =new book({
            BookName :bookName,
            author:author,
            page:page,
            availability:availability,
            issue:issue
        }) 
        await newBook.save()
        res.status(201).json({message:"Book added  succesfully"})
    }catch(error){
        console.log("error in saving book")
        res.status(404).json({message:"server  error during book adding"})
    }
}
exports.deleteBook =async(req,res)=>{
    try{
        const {id} =req.params;
        const deleteBook =await book.findByIdAndDelete(id);
        if(!deleteBook)
            return res.status(404).json({message:'Book not found'})
        }
        catch(error){
  res.status(200).json({message:"book deleted succefully"})
        }
    }
exports.show =async(req,res)=>{
    try{
        const book =await book.find()
        res.render('index',{books:book})
    }catch(err){
        console.log("error fetching book")
        res.status(500).send("server error")
    }
}


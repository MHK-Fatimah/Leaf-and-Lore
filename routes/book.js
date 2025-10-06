const router = require("express").Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
// const { json } = require("express");
const Book = require("../models/book");
const {authenticateToken} = require("./userAuth");

//add book ----admin role:
router.post("/add-book", authenticateToken, async (req, res) => {
    try {
        const { id } = req.headers;
        const user = await User.findById(id);
        if(user.role !== "admin"){
           return res
           .status(400)
           .json({message: "You are not allowed to do admin task!"});
        }
        const book = new Book({
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language,
        });
        await book.save();
        res.status(200).json({message: "Book added Succesfully!"});
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error!!!!!" });
    }
});

//update book---- admin role:
router.put("/update-book", authenticateToken, async (req, res) => {
    try {
        const { bookid } = req.headers;
        await Book.findByIdAndUpdate(bookid, {
             url: req.body.url,
            title: req.body.title,
            author: req.body.author,
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language,
        });
        
        return res.status(200).json({message: "Book updated Succesfully!"});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "error occured" });
    }
});

//delete-books-----admin role:
router.delete("/delete-book" , authenticateToken, async (req, res) =>{
    try{
        const {bookid} = req.headers;
        await Book.findByIdAndDelete(bookid);
        return res.status(200).json({
            message: "Book Deleted Successfully",
        });
    } catch(error){
        return res.status(500).json({ message: "An Error occured"});
    }
});

//get all books: (public api)
router.get("/get-all-books", async (req, res) =>{
    try{
        const books = await Book.find().sort({ createdAt: -1});
        return res.json({
            status: "Success",
            data: books,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "An Error occured"});
    }
});

//get recently added four books:(public api)
router.get("/get-recent-books", async (req, res) =>{
    try{
        const books = await Book.find().sort({createdAt: -1}).limit(4);
        return res.json({
            staus: "Success",
            data: books,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "An error occured"});
    }
});

//get-book by id:(public api)
router.get("/get-book-by-id/:id", async (req, res) =>{
    try{
        const { id } = req.params;
        const book = await Book.findById(id);
        return res.json({
            status: "Success",
            data: book,
        });
    } catch (error){
        console.log(error);
        return res.status(500).json({message: "An error Occured"});
    }
})
module.exports = router;
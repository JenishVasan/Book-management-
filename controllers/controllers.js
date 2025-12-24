const multer = require("multer")
const bookModel = require("../models/bookSchema")

const home = async (req, res) => {
    try {
        const data = await bookModel.find();
        res.render("index", { data })
    } catch (error) {
        console.log("Error fetching data:", error);
        res.render("index", { data: [] })
    }
}


const addBook = async (req, res, next) => {
    try {
        let { bookName, auther, price, categories, pages } = req.body

        // let path = req.file.path.replace(/\\/g, "/");
        let path = req.file.path
        console.log(req.file);

        const book = new bookModel({ bookName: bookName, auther: auther, price: price, categories: categories, pages: pages, BookImg: path });
        await book.save()
        console.log("Data Added Successfully");
        res.redirect("/")
    } catch (error) {
        console.log("Failed to add data:", error);
        res.redirect('/');
    }
}


const deleteBook = async (req, res) => {
    try {
        await bookModel.deleteOne({ _id: req.params.id })
        console.log("Data Deleted Successfully");
        res.redirect("/")
    } catch (error) {
        console.log("Failed to delete data:", error);

        res.redirect('/');
    }
}
const renderEditPage = async (req, res) => {
    try {
        const book = await bookModel.findOne({ _id: req.params.id })
        res.render("edit", { data: book })
    } catch (error) {
        console.log("Failed to render edit page:", error)
        res.redirect("/")
    }
}

const updateBook = async (req, res) => {
    try {
        await bookModel.updateOne({ _id: req.params.id }, { $set: req.body })
        console.log("Data Updated Successfully")
        res.redirect("/")
    } catch (error) {
        console.log("Failed to update data:", error)
        res.redirect('/')
    }
}


module.exports = { home, addBook, deleteBook, renderEditPage, updateBook }


const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    bookName: {
        type: String,
        required: true
    },
    auther: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    categories: {
        type: String,
        required: true
    },
    pages: {
        type: Number,
        required: true
    },
    BookImg: {
        type: String,
        required: true
    }
})

const bookModel = mongoose.model("bookModel", bookSchema)

module.exports = bookModel;
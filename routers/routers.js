const express = require('express')
const { home, addBook, deleteBook, renderEditPage, updateBook } = require("../controllers/controllers")
const upload = require("../middleware/multer")

const router = express.Router()

router.get("/", home)

router.post("/", upload.single('BookImg'), addBook)

router.get("/delete/:id", deleteBook)

router.get("/update/:id", renderEditPage)
router.post("/update/:id", updateBook)

module.exports = router


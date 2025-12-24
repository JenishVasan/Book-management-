const express = require("express");
const connectDB = require("./Db/BookDb");
const app = express();
const router = require("./routers/routers")
connectDB();

app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"));
app.set("view engine", 'ejs')

app.use('/', express.static('public'))
app.use('/uploads', express.static('uploads'))
app.use('/', router)


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});



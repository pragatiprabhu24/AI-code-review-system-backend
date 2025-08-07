const express = require('express');
const multer  = require('multer')
const codeUploadRoutes = require("./routes/codeUploadRoutes")

const app = express();

const PORT = 5000;


app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api/code', codeUploadRoutes);

app.listen(PORT, () => {
    console.log("server is running")
})
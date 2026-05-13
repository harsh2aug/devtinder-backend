const express = require("express")
const app = express();

const { adminAuth, userAuth } = require('./middlewares/auth')

app.use("/admin", adminAuth)

app.get("/user/getData", userAuth, (req, res) => {
    res.send("User Data!")
})

app.get("/admin/getAllData", (req, res) => {
    res.send("Admin All Data!")
})

app.get("/admin/deleteAlldata", (req, res) => {
    res.send("Deleted All Data!")
})

app.listen(2822, () => {
    console.log("Server Successfully running on port number 2822")
})
const express = require("express")

const app = express();

app.use("/hello", (req, res) => {
    res.send("Hello Hell hello!")
})

app.use("/test", (req, res) => {
    res.send("Hello World fron the Test!")
})

app.use("/xyz", (req, res) => {
    res.send("Hello World fron the XYZ!")
})

app.use("/", (req, res) => {
    res.send("Hello World fron the Dashboard!")
})

app.listen(7777, () => {
    console.log("Server Successfully running on port number 7777")
})
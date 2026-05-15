require("dotenv").config();
const express = require("express")
const connectDB = require("./config/database")
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res) => {
    // const userObj = {
    const user = new User({
        firstName: "Ranbir",
        lastName: "Kapoor",
        emailId: "ranbir@kapoor.com",
        password: "ranbir@123",
    });
    try {
        await user.save()
        res.send("User Registered Successfully!")
    } catch (error) {
        res.status(400).send("User Registration Failed!", error)
    }
})


connectDB().then(() => {
    console.log("Database Connected Successfully!");
    app.listen(process.env.PORT, () => {
        console.log("Server Successfully running on port number: ", process.env.PORT)
    })
}).catch((err) => {
    console.log("Database Connection Failed!", err)
})


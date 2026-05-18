require("dotenv").config();
const express = require("express")
const connectDB = require("./config/database")
const app = express();
const User = require("./models/user");

app.use(express.json())

app.post("/signup", async (req, res) => {
    console.log(req.body)

    const user = new User(req.body);
    try {
        await user.save()
        res.send("User Registered Successfully!")
    } catch (error) {
        res.status(400).send("User Registration Failed!", error)
    }
})

app.post("/user", async (req, res) => {
    const userEmail = req.body.emailId;
    try {
        const user = await User.findOne({ emailId: userEmail });
        console.log(user)
        if (user.length === 0) {
            return res.status(404).send("User Not Found!")
        }
        res.send(user)
    } catch (error) {
        res.status(400).send("User Not Found!", error)
    }

})


app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({});
        res.send(users)
    } catch (error) {

    }
})

app.delete("/user", async (req, res) => {
    const userId = req.body.userId;
    try {
        const user = await User.findByIdAndDelete({ _id: userId });
        res.send("User Deleted Successfully!")
    } catch (error) {
        res.status(400).send("User Not Found!", error)
    }
})


app.put("/user", async (req, res) => {
    const userId = req.body.userId;

    try {

        const user = await User.findOneAndReplace(
            { _id: userId },
            req.body
        );

        console.log(user);
        res.send(user);

    } catch (error) {
        res.status(400).send("User Not Found!");
    }
});

connectDB().then(() => {
    console.log("Database Connected Successfully!");
    app.listen(process.env.PORT, () => {
        console.log("Server Successfully running on port number: ", process.env.PORT)
    })
}).catch((err) => {
    console.log("Database Connection Failed!", err)
})


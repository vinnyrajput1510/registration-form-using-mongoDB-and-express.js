const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/registrationDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const User = mongoose.model("User", {
  name: String,
  email: String,
  phone: String,
  password: String,
  gender: String
});


// Route
app.post("/add-user", async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    password: req.body.password,
    gender: req.body.gender
  });

  await user.save();
  res.send("Registration Successful ✅");
});


app.listen(5000, () => console.log("Server running on port 5000"));

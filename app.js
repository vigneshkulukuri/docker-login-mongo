const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://mongo:27017/logindb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

app.post("/login", async (req, res) => {
  const user = new User(req.body);
  await user.save();

  res.send("<h1>Login Successful! Data Saved in MongoDB</h1>");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
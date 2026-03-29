const express = require("express");
const mongoose = require("mongoose");

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set("view engine", "ejs");

// import routes
const studentRoutes = require("./routes/studentRoutes");

// import model (for EJS rendering)
const Student = require("./models/studentModel");

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// API routes
app.use("/students", studentRoutes);

// 🔥 EJS ROUTES

// show all students
app.get("/", async (req, res) => {
  const students = await Student.find();
  res.render("index", { students });
});

// show form
app.get("/add", (req, res) => {
  res.render("add");
});

// validation middleware
const validate = require("./middleware/validate");

// handle form
app.post("/add", validate, async (req, res) => {
  await Student.create(req.body);
  res.redirect("/");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
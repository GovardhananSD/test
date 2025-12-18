const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb+srv://govardananvilla2_db_user:admin123@cluster0.zrsgmpc.mongodb.net/test")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Test API
app.get("/", (req, res) => {
  res.send("API is working");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

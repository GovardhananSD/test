const mongoose = require("mongoose");

const mongoURL = "mongodb+srv://govardananvilla2_db_user:admin123@cluster0.zrsgmpc.mongodb.net/test";

mongoose.connect(mongoURL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

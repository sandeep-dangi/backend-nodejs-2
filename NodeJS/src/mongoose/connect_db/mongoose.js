const mongoose = require("mongoose");

// db connection
mongoose.connect("mongodb://127.0.0.1:27017/SellAndBuy", {
  // useCreateIndex: true,
  // useFindAndModify: false,
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("✅ MongoDB connected successfully");
})
.catch(err => {
  console.error("❌ MongoDB connection error:", err.message);
});

module.exports = mongoose;

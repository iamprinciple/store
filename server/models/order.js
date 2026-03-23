const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  email: String,
  name: String,
  amount: Number,
  product: String,
  status: String,
  reference: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", OrderSchema);
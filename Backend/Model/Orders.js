const mongoose = require("mongoose");
const { Schema } = mongoose;

const OrdersSchema = new Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
});

const Order = mongoose.model("Order",OrdersSchema);

module.exports = Order;


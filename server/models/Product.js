const mongoose = require("mongoose");

const emiSchema = new mongoose.Schema({
  tenure: Number,
  monthlyAmount: Number,
  interestRate: Number,
  cashback: Number
});

const variantSchema = new mongoose.Schema({
  color: String,
  storage: String,
  price: Number,
  image: String
});

const productSchema = new mongoose.Schema({
  name: String,
  slug: { type: String, unique: true },
  mrp: Number,
  variants: [variantSchema],
  emiPlans: [emiSchema]
});

module.exports = mongoose.model("Product", productSchema);
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  oldprice: {
    type: Number,
    required: true,
    min: 0
  },

  discount: {
    type: Number,
    required: true,
    min: 0
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categories",
    required: true
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
  },

  pic1: {
    type: String,
    default: "no-image.jpg",
    required: true
  },

  pic2: {
    type: String,
    default: "no-image.jpg"
  },

  pic3: {
    type: String,
    default: "no-image.jpg"
  },

  pic4: {
    type: String,
    default: "no-image.jpg"
  },

  pic5: {
    type: String,
    default: "no-image.jpg"
  },

  stock: {
    type: Number,
    default: 100,
    min: 0
  },

  video: {
    type: String,
    default: ''
  }

},
{
  timestamps: true
}
);

module.exports = mongoose.models.products || mongoose.model("products", productSchema);
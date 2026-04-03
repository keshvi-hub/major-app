const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",
    required:true,
    unique:true
  },

  items:[
    {
      productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products"
      },
      quantity:Number
    }
  ]

});

module.exports = mongoose.model("carts",cartSchema);
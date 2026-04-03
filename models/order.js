const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"users",
    required:true
  },

  items:[
    {
      productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"products"
      },
      quantity:{
        type:Number,
        default:1
      }
    }
  ],

  total:{
    type:Number,
    required:true
  },

  address:{
    type: mongoose.Schema.Types.Mixed,
    default: ''
  },

  status:{
    type:String,
    default:"Pending"
  },

  createdAt:{
    type:Date,
    default:Date.now
  },
  paymentMethod:{
    type:String,
    default:'COD'
  }

});

module.exports = mongoose.model("orders",orderSchema);
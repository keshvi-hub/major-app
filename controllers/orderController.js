const Order = require("../models/order");
const Cart = require("../models/cart");


// CREATE ORDER
exports.createOrder = async (req, res) => {

  try {

    const { userId, items, total, address, paymentMethod } = req.body;

    const order = await Order.create({
      userId,
      items,
      total,
      address,
      paymentMethod
    });

    // Clear cart items after order (keep document for history)
    await Cart.findOneAndUpdate({ userId }, { $set: { items: [] } });

    res.status(201).json({
      message: "Order placed successfully",
      data: order
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};


// GET USER ORDERS
exports.getUserOrders = async(req,res)=>{

  try{

    const orders = await Order.find({userId:req.params.userId})
    .populate("items.productId")
    .sort({createdAt:-1});

    res.json({
      message:"User Orders",
      data:orders
    });

  }catch(error){
    res.status(500).json({error:error.message});
  }

};


// GET ALL ORDERS (ADMIN)
exports.getAllOrders = async(req,res)=>{

  try{

    const orders = await Order.find()
    .populate("items.productId")
    .populate("userId","username email mobileno")
    .sort({createdAt:-1});

    res.json({
      message:"All Orders",
      data:orders
    });

  }catch(error){
    console.error("getAllOrders error:", error);
    res.status(500).json({error:error.message});
  }

};


// UPDATE ORDER STATUS
exports.updateOrderStatus = async(req,res)=>{

  try{

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {status:req.body.status},
      {new:true}
    );

    res.json({
      message:"Order status updated",
      data:order
    });

  }catch(error){
    res.status(500).json({error:error.message});
  }

};
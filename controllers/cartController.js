const Cart = require("../models/cart");
const Food = require("../models/productModel");


// ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    console.log('addToCart called:', { userId, productId, quantity });

    // Validate userId is a proper ObjectId
    if (!userId || !/^[a-f\d]{24}$/i.test(userId)) {
      return res.status(400).json({ message: "Invalid or missing userId" });
    }

    // Check stock before adding
    const product = await Food.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    if (product.stock === 0) {
      return res.status(400).json({ message: "This product is out of stock" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {

      cart = new Cart({
        userId,
        items: [{
          productId,
          quantity: Number(quantity)
        }]
      });

    } else {

      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {

        cart.items[itemIndex].quantity += Number(quantity);

      } else {

        cart.items.push({
          productId,
          quantity: Number(quantity)
        });

      }

    }

    await cart.save();

    const populatedCart = await Cart.findOne({ userId })
      .populate("items.productId");

    res.json({
      message: "Food added to cart",
      data: populatedCart
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCart = async (req, res) => {

  try {

    const { userId } = req.params;

    const cart = await Cart.findOne({ userId })
      .populate("items.productId");

    if (!cart) {
      return res.json({
        message: "Cart empty",
        data: []
      });
    }

    res.json({
      message: "User Cart",
      data: cart
    });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};
exports.increaseQty = async (req, res) => {

  try {

    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });

    const item = cart.items.find(
      item => item.productId._id?.toString() === productId || item.productId.toString() === productId
    );

    if (item) {
      item.quantity += 1;
    }

    await cart.save();

    const populatedCart = await Cart.findOne({ userId }).populate("items.productId");

    res.json({
      message: "Quantity increased",
      data: populatedCart
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};
exports.decreaseQty = async (req, res) => {

  try {

    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });

    const item = cart.items.find(
      item => item.productId._id?.toString() === productId || item.productId.toString() === productId
    );

    if (item && item.quantity > 1) {
      item.quantity -= 1;
    }

    await cart.save();

    const populatedCart = await Cart.findOne({ userId }).populate("items.productId");

    res.json({
      message: "Quantity decreased",
      data: populatedCart
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};
exports.removeItem = async (req, res) => {

  try {

    const { userId, productId } = req.body;

    await Cart.findOneAndUpdate(
      { userId },
      { $pull: { items: { productId: productId } } },
      { new: true }
    );

    const populatedCart = await Cart.findOne({ userId }).populate("items.productId");

    res.json({
      message: "Item removed",
      data: populatedCart || { items: [] }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};
exports.clearCart = async (req, res) => {

  try {

    const { userId } = req.body;

    await Cart.findOneAndDelete({ userId });

    res.json({
      message: "Cart cleared"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

};
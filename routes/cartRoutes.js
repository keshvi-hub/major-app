const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

// Specific routes MUST come before /:userId to avoid conflicts
router.post("/add", cartController.addToCart);
router.put("/increase", cartController.increaseQty);
router.put("/decrease", cartController.decreaseQty);
router.delete("/remove", cartController.removeItem);
router.delete("/clear", cartController.clearCart);

// Dynamic route last
router.get("/:userId", cartController.getCart);

module.exports = router;

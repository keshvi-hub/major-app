const prodService = require('../services/productservice');

const addProduct = async (req, res) => {
  try {
    const { name, description, price, oldprice, discount, categoryId, userId, stock } =
      req.body;

    if (!req.files || !req.files.pic1 || !req.files.pic1[0]) {
      return res.status(400).json({ message: 'Primary image (pic1) is required' });
    }

    // Ensure categoryId is a string, not an object
    const cleanCategoryId = typeof categoryId === 'object' ? categoryId._id || categoryId.toString() : categoryId;

    const new_product = {
      name,
      description,
      price,
      oldprice,
      discount,
      categoryId: cleanCategoryId,
      userId,
      pic1: req.files.pic1[0].filename,
      pic2: req.files.pic2 && req.files.pic2[0] ? req.files.pic2[0].filename : undefined,
      pic3: req.files.pic3 && req.files.pic3[0] ? req.files.pic3[0].filename : undefined,
      pic4: req.files.pic4 && req.files.pic4[0] ? req.files.pic4[0].filename : undefined,
      pic5: req.files.pic5 && req.files.pic5[0] ? req.files.pic5[0].filename : undefined,
      stock: stock !== undefined ? Number(stock) : 100,
      video: req.files.video && req.files.video[0] ? req.files.video[0].filename : undefined,
    };
    const addedProduct = await prodService.add(new_product);

    res
      .status(201)
      .json({ message: 'Product added successfully', data: addedProduct });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const allproducts = await prodService.get();

    res.status(200).json({ message: 'All products', data: allproducts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await prodService.getbyid(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product', data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { name, description, price, oldprice, discount, categoryId, userId, stock } =
      req.body;

    // Ensure categoryId is a string, not an object
    const cleanCategoryId = typeof categoryId === 'object' ? categoryId._id || categoryId.toString() : categoryId;

    const updateData = {
      name,
      description,
      price,
      oldprice,
      discount,
      categoryId: cleanCategoryId,
      userId,
      stock: stock !== undefined ? Number(stock) : undefined,
    };

    if (req.files && req.files.pic1 && req.files.pic1[0]) {
      updateData.pic1 = req.files.pic1[0].filename;
    }

    if (req.files && req.files.pic2 && req.files.pic2[0]) {
      updateData.pic2 = req.files.pic2[0].filename;
    }

    if (req.files && req.files.pic3 && req.files.pic3[0]) {
      updateData.pic3 = req.files.pic3[0].filename;
    }

    if (req.files && req.files.pic4 && req.files.pic4[0]) {
      updateData.pic4 = req.files.pic4[0].filename;
    }

    if (req.files && req.files.pic5 && req.files.pic5[0]) {
      updateData.pic5 = req.files.pic5[0].filename;
    }

    if (req.files && req.files.video && req.files.video[0]) {
      updateData.video = req.files.video[0].filename;
    }

    const updatedProduct = await prodService.update(req.params.id, updateData);

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res
      .status(200)
      .json({ message: 'Product updated successfully', data: updatedProduct });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const deleted = await prodService.remove(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};


const Category = require("../models/categoryModel");

// Add Category with Image
exports.addCategory = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const category = new Category({
      cat_name: req.body.cat_name,
      cat_pic: req.file.filename
    });

    await category.save();

    res.status(201).json({
      message: "Category added successfully",
      data: category
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const fs = require('fs');
const path = require('path');

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { cat_name } = req.body;

    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    let updateData = { cat_name };

    if (req.file) {
      // Safely delete old image — ignore if file doesn't exist
      try {
        const oldPath = path.join(__dirname, '../uploads/', category.cat_pic);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      } catch (e) { /* ignore file deletion errors */ }

      updateData.cat_pic = req.file.filename;
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: false }
    );

    res.json({
      message: "Category updated successfully",
      data: updatedCategory
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCategoriesById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({
      message: "Single Category",
      data: category   // 🔥 must be inside data
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Category (Optional: delete image file also)
exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

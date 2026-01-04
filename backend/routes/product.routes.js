const express = require('express');
const Product = require('../models/Product');
const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ 
        message: 'Failed to create product', 
        error: error.message 
    });
  }
});


router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ 
        message: 'Failed to fetch products', 
        error: error.message 
    });
  }
});


router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ 
        message: 'Product not found' 
    });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ 
        message: 'Invalid Product ID format', 
        error: error.message 
    });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ 
        message: 'Product not found to update' 
    });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ 
        message: 'Update failed', 
        error: error.message 
    });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ 
        message: 'Product already deleted or not found' 
    });
    }
    res.json({ 
        message: 'Product successfully deleted' 
    });
  } catch (error) {
    res.status(500).json({ 
        message: 'Deletion failed', 
        error: error.message 
    });
  }
});

module.exports = router;
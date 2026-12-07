const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');
const sampleProducts = require('../data/sampleProducts');

// In-memory fallback store if MongoDB is not running locally
let memoryProducts = [...sampleProducts];
let memoryOrders = [];

const isDbConnected = () => mongoose.connection.readyState === 1;

// GET all products (with optional search, make, category filters)
router.get('/products', async (req, res) => {
  try {
    const { search = '', make = 'all', category = 'all' } = req.query;
    let items = isDbConnected() ? await Product.find() : memoryProducts;

    if (isDbConnected() && items.length === 0) {
      await Product.insertMany(sampleProducts.map(({ _id, ...rest }) => rest));
      items = await Product.find();
    }

    const filtered = items.filter(p => {
      const matchSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.specs.toLowerCase().includes(search.toLowerCase());
      const matchMake = make === 'all' || p.make === make;
      const matchCat = category === 'all' || p.category === category;
      return matchSearch && matchMake && matchCat;
    });

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add a new product (Admin)
router.post('/products', async (req, res) => {
  try {
    const { title, make, category, price, specs } = req.body;
    if (isDbConnected()) {
      const created = await Product.create({ title, make, category, price, specs });
      return res.status(201).json(created);
    }
    const newProd = {
      _id: String(Date.now()),
      title,
      make,
      category,
      price: Number(price),
      specs,
      rating: '★★★★★ (New)',
      inStock: 20
    };
    memoryProducts.push(newProd);
    res.status(201).json(newProd);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET all orders
router.get('/orders', async (req, res) => {
  try {
    const orders = isDbConnected() ? await Order.find().sort({ createdAt: -1 }) : memoryOrders;
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST demo checkout order
router.post('/orders', async (req, res) => {
  try {
    const { customerName, customerEmail, shippingAddress, items, totalAmount } = req.body;
    const orderData = {
      orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      customerName,
      customerEmail,
      shippingAddress,
      items,
      totalAmount,
      trackingNumber: 'TRK' + Math.floor(10000000 + Math.random() * 90000000),
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    if (isDbConnected()) {
      const saved = await Order.create(orderData);
      return res.status(201).json(saved);
    }
    memoryOrders.unshift(orderData);
    res.status(201).json(orderData);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;

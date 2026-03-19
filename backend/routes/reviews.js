const express = require('express');
const router = express.Router();
const Review = require('../models/review');
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ADD REVIEW
router.post('/', protect, async (req, res) => {
  try {
    const { product, rating, comment } = req.body;
    const existing = await Review.findOne({ product, user: req.user.id });
    if (existing) return res.status(400).json({ message: 'You already reviewed this product!' });
    const review = await Review.create({
      product,
      user: req.user.id,
      name: req.user.name || 'User',
      rating,
      comment
    });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET REVIEWS FOR A PRODUCT
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
    const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0;
    res.json({ reviews, average: avg, total: reviews.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
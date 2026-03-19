const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      name: String,
      price: Number,
      qty: Number,
      size: String,
      image: String
    }
  ],
  totalPrice: { type: Number, required: true },
  status: { type: String, default: 'Pending' },
  paymentId: { type: String },
  address: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
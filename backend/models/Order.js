const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
    {
        userId: Number,
        productIds: [String],
        totalAmount: Number
    });

module.exports = mongoose.model('Order', orderSchema);

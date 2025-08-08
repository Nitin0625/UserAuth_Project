const mongoose = require('mongoose');

const SubUserSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    address: String,
    age: Number,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // main account ka id
}, { timestamps: true });

module.exports = mongoose.model('SubUser', SubUserSchema);

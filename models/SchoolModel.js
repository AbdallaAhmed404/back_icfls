const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    code: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },
    books: [{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Resource', // المرجع
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('School', schoolSchema);
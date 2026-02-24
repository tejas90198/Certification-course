const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullname: String,
    email: { type: String, required: true, unique: true },
    password: String,
});

const USER = mongoose.model('User', userSchema);
module.exports = USER;
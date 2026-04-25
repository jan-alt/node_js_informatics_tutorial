const mongoose = require('mongoose');

module.exports = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('Connected to MongoDB even on a non-Friday!');
    } catch (err) {
        console.log('Connection failed: ' + e.message);
        process.exit(1);
    }
}
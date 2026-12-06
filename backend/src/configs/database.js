const mongoose = require("mongoose");
const database = mongoose.connect(process.env.MONGO_URI);
module.exports = database;
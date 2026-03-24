const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

name: String,

email: {
type: String,
unique: true
},

password: String,

tier: {
type: String,
enum: ["free","basic","premium"],
default: "free"
}

});

module.exports = mongoose.model("User", userSchema);
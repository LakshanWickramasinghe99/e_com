const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name:  { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  address: {
    street: String, city: String, state: String, zip: String, country: String,
  },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await require("bcryptjs").hash(this.password, await require("bcryptjs").genSalt(10));
  next();
});

userSchema.methods.matchPassword = async function (entered) {
  return require("bcryptjs").compare(entered, this.password);
};

module.exports = mongoose.model("User", userSchema);
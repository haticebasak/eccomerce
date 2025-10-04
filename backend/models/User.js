const mongoose = require("mongoose");//MongoDB veritabanı ile etkileşimde bulunmak için kullanılan kütüphane.
const bcrypt = require("bcryptjs");//Şifreleri güvenli bir şekilde hashlemek (şifrelemek) ve doğrulamak için kullanılan kütüphane.

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true, trim: true },
  basket:{type:Array, default:[]},
  orders:{type:Array, default:[]},
});

// Şifreyi kaydetmeden önce hash'ler
UserSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

// Şifre doğrulama yöntemi
UserSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

const User = mongoose.model("User", UserSchema);

module.exports = User;

const {Schema, model} = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: {
      type: String,
      required:true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {type: String, required: true, minlength: 8, select: false},
    age: { type: Number, required: true, min: 18},
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER", required: true}
  },
  {
    collection: 'users',
    timestamps: true, 
    versionKey: 'version', 
    optimisticConcurrency: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
    toObject: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        return ret;
      },
    },
  }
);
userSchema.index({ role: 1, active: 1 });
module.exports = model("User", userSchema);

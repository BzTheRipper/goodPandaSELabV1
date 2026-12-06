import mongoose from "mongoose";

// Stores the minimum identity and authorization data required by GoodPanda.
const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    // Bangladeshi mobile number, stored in full: +880 followed by 10 digits.
    phone: {
      type: String,
      required: true,
      unique: true,
      match: /^\+8801\d{9}$/
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    profilepic: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["customer", "restaurant_owner", "admin"],
      required: true,
      default: "customer",
    },

  },
  { timestamps: true }
);

export default mongoose.model("user", userSchema);

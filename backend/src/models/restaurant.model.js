import mongoose from "mongoose";

// A restaurant belongs to one restaurant owner and must be approved by an admin before customers see it.
const restaurantSchema = new mongoose.Schema(
  {
    // The user who owns this restaurant. One restaurant per owner for now.
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ""
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    // Bangladeshi mobile number, stored in full: +880 followed by 10 digits.
    phone: {
      type: String,
      required: true,
      match: /^\+8801\d{9}$/
    },
    image: {
      type: String,
      default: ""
    },
    // Owners switch this to show whether they are taking orders right now.
    isOpen: {
      type: Boolean,
      default: true
    },
    // pending: waiting for an admin. approved: visible to customers. rejected: not visible.
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("restaurant", restaurantSchema);

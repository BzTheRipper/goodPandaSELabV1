// menuItem.model.js
import mongoose from "mongoose";

// One dish on a restaurant's menu. The owner adds and edits these; customers see them once the restaurant is approved.
const menuItemSchema = new mongoose.Schema(
  {
    // The restaurant this dish belongs to.
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "restaurant",
      required: true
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
    // Price in taka. Must be more than 0 and no more than 100,000.
    price: {
      type: Number,
      required: true,
      min: 1,
      max: 100000
    },
    // A link to a photo of the dish. Empty means no photo. Only http:// or https:// links are allowed.
    image: {
      type: String,
      trim: true,
      maxlength: 1000,
      match: /^(https?:\/\/\S+)?$/,
      default: ""
    },
    // The owner switches this off when the dish is sold out.
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  // Adds createdAt and updatedAt automatically.
  { timestamps: true }
);

// Makes "all dishes of this restaurant" fast to look up.
menuItemSchema.index({ restaurant: 1, createdAt: -1 });

export default mongoose.model("menuItem", menuItemSchema);

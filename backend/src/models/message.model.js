// message.model.js
import mongoose from "mongoose";

// One chat message sent from one user to another. Saved so chat history survives a refresh.
const messageSchema = new mongoose.Schema(
  {
    // The user who sent the message.
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true
    },
    // The user who receives the message.
    to: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000
    }
  },
  // Adds createdAt (when it was sent) and updatedAt automatically.
  { timestamps: true }
);

// Makes "all messages between these two people, oldest first" fast to look up.
messageSchema.index({ from: 1, to: 1, createdAt: 1 });

export default mongoose.model("message", messageSchema);

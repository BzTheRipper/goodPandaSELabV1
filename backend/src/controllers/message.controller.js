import mongoose from "mongoose";
import Message from "../models/message.model.js";

// Returns the chat history between the logged-in user and one other user, oldest first.
export async function getConversation(req, res) {
  try {
    const otherUserId = req.params.userId;
    if (!mongoose.isValidObjectId(otherUserId)) {
      return res.status(400).json({ message: "Invalid user id." });
    }

    const myId = req.user._id;

    // Messages I sent to them, and messages they sent to me.
    const messages = await Message.find({
      $or: [
        { from: myId, to: otherUserId },
        { from: otherUserId, to: myId }
      ]
    })
      .sort({ createdAt: 1 })
      .lean();

    // Same shape as the live "new-message" event, plus "to".
    return res.json(
      messages.map((message) => ({
        _id: message._id.toString(),
        from: message.from.toString(),
        to: message.to.toString(),
        text: message.text,
        createdAt: message.createdAt.getTime()
      }))
    );
  } catch (error) {
    console.error("Error in getConversation:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}

import mongoose from "mongoose";

const droneSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    // আসল password না, bcrypt দিয়ে hash করে রাখবে (user-এর মতো)
    passwordHash: { type: String, required: true, select: false },
    
    passwordEncrypted: { type: String, select: false },

    type: { type: String, required: true, trim: true },          // যেমন "Quadcopter", "Hexacopter"

    flightTime: { type: Number, required: true, min: 0 },         // মিনিট

    payloadCapacity: { type: Number, required: true, min: 0 },    // কেজি

    dimensions: {
      height: { type: Number, min: 0 },   // সেমি
      width: { type: Number, min: 0 },    // সেমি
      length: { type: Number, min: 0 },   // সেমি
    },

    profilepic: { type: String, default: "" },

    maxAltitude: { type: Number, min: 0, default: 0 },   // মিটার

    // যাদের এই drone চালানোর অনুমতি আছে, তাদের User id-র list
    accessUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  },
  { timestamps: true }
);

const Drone = mongoose.model("Drone", droneSchema);

export default Drone;
const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    uniqueId: { type: String, unique: true, trim: true, default: "" },
    type: { type: Number, enum: [12, 13, 14] },
    coin: { type: Number, default: 0 },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, // Sender
    otherUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, // Receiver
    date: { type: String, default: "" },
    rouletteGame: { type: Object, default: {} },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

historySchema.index({ type: 1 });
historySchema.index({ userId: 1 });
historySchema.index({ otherUserId: 1 });

module.exports = mongoose.model("History", historySchema);

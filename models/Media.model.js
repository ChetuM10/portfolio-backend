import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    format: {
      type: String,
      default: "",
    },
    size: {
      type: Number,
      default: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    alt: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Indexes
mediaSchema.index({ publicId: 1 });
mediaSchema.index({ createdAt: -1 });

export default mongoose.model("Media", mediaSchema);

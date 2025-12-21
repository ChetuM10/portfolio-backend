import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["frontend", "backend", "database", "devops", "tools", "other"],
      default: "other",
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: 50,
    },
    icon: {
      type: String,
      default: "",
    },
    order: {
      type: Number,
      default: 0,
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Indexes
skillSchema.index({ category: 1 });
skillSchema.index({ order: 1 });

export default mongoose.model("Skill", skillSchema);

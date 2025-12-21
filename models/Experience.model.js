import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    company: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: "",
    },
    type: {
      type: String,
      enum: ["work", "education", "certification"],
      default: "work",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      default: "",
    },
    achievements: [{ type: String }],
    technologies: [{ type: String }],
    logo: {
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
experienceSchema.index({ type: 1 });
experienceSchema.index({ startDate: -1 });
experienceSchema.index({ isVisible: 1 });

export default mongoose.model("Experience", experienceSchema);

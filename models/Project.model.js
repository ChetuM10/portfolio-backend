import mongoose from "mongoose";
import slugify from "slugify";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      default: "",
    },
    thumbnail: {
      type: String,
      default: "",
    },
    images: [{ type: String }],
    technologies: [{ type: String }],
    category: {
      type: String,
      default: "web",
    },
    liveUrl: {
      type: String,
      default: "",
    },
    githubUrl: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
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

// Indexes (slug index auto-created via unique:true in schema)
projectSchema.index({ category: 1 });
projectSchema.index({ featured: 1, isVisible: 1 });
projectSchema.index({ createdAt: -1 });

projectSchema.pre("save", function (next) {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model("Project", projectSchema);

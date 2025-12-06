import mongoose from "mongoose"

const aboutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      default: "About Me",
    },
    subtitle: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    resume: {
      type: String,
      default: "",
    },
    stats: [
      {
        label: String,
        value: String,
      },
    ],
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      instagram: { type: String, default: "" },
      email: { type: String, default: "" },
    },
  },
  { timestamps: true },
)

export default mongoose.model("About", aboutSchema)

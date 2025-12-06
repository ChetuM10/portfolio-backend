import cloudinary, { uploadToCloudinary } from "../config/cloudinary.js";
import Media from "../models/Media.model.js";

// @desc    Upload image
// @route   POST /api/upload/image
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const result = await uploadToCloudinary(req.file.buffer, {
      folder: "portfolio-cms",
    });

    const media = await Media.create({
      filename: req.file.originalname,
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      size: req.file.size,
    });

    res.status(201).json({
      success: true,
      data: {
        url: result.secure_url,
        publicId: result.public_id,
        media,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload multiple images
// @route   POST /api/upload/images
export const uploadMultipleImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No files uploaded" });
    }

    const mediaItems = await Promise.all(
      req.files.map(async (file) => {
        const result = await uploadToCloudinary(file.buffer, {
          folder: "portfolio-cms",
        });

        return await Media.create({
          filename: file.originalname,
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          size: file.size,
        });
      })
    );

    res.status(201).json({
      success: true,
      data: mediaItems,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all media
// @route   GET /api/upload/media
export const getAllMedia = async (req, res) => {
  try {
    const media = await Media.find().sort({ createdAt: -1 });
    res.json({ success: true, data: media });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete image
// @route   DELETE /api/upload/:id
export const deleteImage = async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res
        .status(404)
        .json({ success: false, message: "Media not found" });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(media.publicId);

    // Delete from database
    await Media.findByIdAndDelete(req.params.id);

    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

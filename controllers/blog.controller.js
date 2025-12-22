import Blog from "../models/Blog.model.js";
import { paginateQuery } from "../utils/pagination.js";

// @desc    Get all blogs
// @route   GET /api/blogs
export const getBlogs = async (req, res) => {
  try {
    const { published, category, tag } = req.query;
    const filter = {};

    if (published === "true") filter.isPublished = true;
    if (category) filter.category = category;
    if (tag) filter.tags = { $in: [tag] };

    const { data, pagination } = await paginateQuery(Blog, filter, req.query, {
      sort: { publishedAt: -1, createdAt: -1 },
      populate: { path: "author", select: "name avatar" },
    });

    res.json({ success: true, data, pagination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single blog
// @route   GET /api/blogs/:slug
export const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug }).populate(
      "author",
      "name avatar"
    );
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    // Increment views
    blog.views += 1;
    await blog.save();
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get blog by ID (for admin)
// @route   GET /api/blogs/id/:id
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create blog
// @route   POST /api/blogs
export const createBlog = async (req, res) => {
  try {
    req.body.author = req.user._id;
    if (req.body.isPublished && !req.body.publishedAt) {
      req.body.publishedAt = new Date();
    }
    const blog = await Blog.create(req.body);
    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
export const updateBlog = async (req, res) => {
  try {
    if (req.body.isPublished && !req.body.publishedAt) {
      const existingBlog = await Blog.findById(req.params.id);
      if (!existingBlog.publishedAt) {
        req.body.publishedAt = new Date();
      }
    }
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

import Testimonial from "../models/Testimonial.model.js"

// @desc    Get all testimonials
// @route   GET /api/testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isVisible: true }).sort({ order: 1 })
    res.json({ success: true, data: testimonials })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get single testimonial
// @route   GET /api/testimonials/:id
export const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id)
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found" })
    }
    res.json({ success: true, data: testimonial })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Create testimonial
// @route   POST /api/testimonials
export const createTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.create(req.body)
    res.status(201).json({ success: true, data: testimonial })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
export const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found" })
    }
    res.json({ success: true, data: testimonial })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id)
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found" })
    }
    res.json({ success: true, data: {} })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

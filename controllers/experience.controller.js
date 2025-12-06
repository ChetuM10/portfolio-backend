import Experience from "../models/Experience.model.js"

// @desc    Get all experiences
// @route   GET /api/experience
export const getExperiences = async (req, res) => {
  try {
    const { type } = req.query
    const filter = { isVisible: true }
    if (type) filter.type = type

    const experiences = await Experience.find(filter).sort({ startDate: -1, order: 1 })
    res.json({ success: true, data: experiences })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get single experience
// @route   GET /api/experience/:id
export const getExperience = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id)
    if (!experience) {
      return res.status(404).json({ success: false, message: "Experience not found" })
    }
    res.json({ success: true, data: experience })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Create experience
// @route   POST /api/experience
export const createExperience = async (req, res) => {
  try {
    const experience = await Experience.create(req.body)
    res.status(201).json({ success: true, data: experience })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Update experience
// @route   PUT /api/experience/:id
export const updateExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!experience) {
      return res.status(404).json({ success: false, message: "Experience not found" })
    }
    res.json({ success: true, data: experience })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Delete experience
// @route   DELETE /api/experience/:id
export const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id)
    if (!experience) {
      return res.status(404).json({ success: false, message: "Experience not found" })
    }
    res.json({ success: true, data: {} })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

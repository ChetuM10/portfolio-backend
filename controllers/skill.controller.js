import Skill from "../models/Skill.model.js"

// @desc    Get all skills
// @route   GET /api/skills
export const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, category: 1 })
    res.json({ success: true, data: skills })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Get single skill
// @route   GET /api/skills/:id
export const getSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id)
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" })
    }
    res.json({ success: true, data: skill })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Create skill
// @route   POST /api/skills
export const createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body)
    res.status(201).json({ success: true, data: skill })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Update skill
// @route   PUT /api/skills/:id
export const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" })
    }
    res.json({ success: true, data: skill })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Delete skill
// @route   DELETE /api/skills/:id
export const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id)
    if (!skill) {
      return res.status(404).json({ success: false, message: "Skill not found" })
    }
    res.json({ success: true, data: {} })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

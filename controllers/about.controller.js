import About from "../models/About.model.js"

// @desc    Get about info
// @route   GET /api/about
export const getAbout = async (req, res) => {
  try {
    let about = await About.findOne()
    if (!about) {
      about = await About.create({
        title: "About Me",
        description: "Welcome to my portfolio!",
      })
    }
    res.json({ success: true, data: about })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// @desc    Update about info
// @route   PUT /api/about
export const updateAbout = async (req, res) => {
  try {
    let about = await About.findOne()
    if (!about) {
      about = await About.create(req.body)
    } else {
      about = await About.findByIdAndUpdate(about._id, req.body, {
        new: true,
        runValidators: true,
      })
    }
    res.json({ success: true, data: about })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

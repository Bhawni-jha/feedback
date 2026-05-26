const validateFeedback = (req, res, next) => {
  const { title, message, category } = req.body;

  if (!title || !message || !category) {
    return res.status(400).json({
      success: false,
      message: "All required fields are needed"
    });
  }

  next();
};

module.exports = validateFeedback;
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const validateFeedback = require("../middleware/validateFeedback");

const {
  createFeedback,
  getAllFeedback,
  getFeedbackById,
  updateFeedback,
  deleteFeedback
} = require("../controllers/feedbackController");


// CREATE
router.post(
  "/",
  authMiddleware,
  validateFeedback,
  createFeedback
);


// READ ALL
router.get("/", authMiddleware, getAllFeedback);


// READ SINGLE
router.get("/:id", authMiddleware, getFeedbackById);


// UPDATE
router.put("/:id", authMiddleware, updateFeedback);


// DELETE
router.delete("/:id", authMiddleware, deleteFeedback);

module.exports = router;
const express = require("express");
const router = express.Router();
const {
  addFlashcardController,
  getFlashcardsController,
} = require("../controllers/flashcardController");

router.post("/flashcard", addFlashcardController);
router.get("/get-subject", getFlashcardsController);

module.exports = router;

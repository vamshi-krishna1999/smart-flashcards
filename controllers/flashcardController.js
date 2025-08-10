const { detectSubject } = require("../helper/subjects");
const { addFlashcard, getFlashcardsByStudent } = require("../helper/data");

// POST /flashcard
function addFlashcardController(req, res) {
  const { student_id, question, answer } = req.body;

  if (!student_id || !question || !answer) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const subject = detectSubject(question);
  addFlashcard({ student_id, question, answer, subject });

  res.json({
    message: "Flashcard added successfully",
    subject,
  });
}

// GET /get-subject
function getFlashcardsController(req, res) {
  const { student_id, limit } = req.query;

  if (!student_id) {
    return res.status(400).json({ error: "student_id is required" });
  }

  const studentFlashcards = getFlashcardsByStudent(student_id);

  const subjectMap = {};
  studentFlashcards.forEach((fc) => {
    if (!subjectMap[fc.subject]) subjectMap[fc.subject] = [];
    subjectMap[fc.subject].push(fc);
  });

  const result = [];
  const subjects = Object.keys(subjectMap);
  let idx = 0;

  while (result.length < limit && subjects.length > 0) {
    const subject = subjects[idx % subjects.length];
    if (subjectMap[subject].length > 0) {
      result.push(subjectMap[subject].shift());
    }
    idx++;
    if (subjects.every((s) => subjectMap[s].length === 0)) break;
  }

  // Shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  res.json(result);
}

module.exports = { addFlashcardController, getFlashcardsController };

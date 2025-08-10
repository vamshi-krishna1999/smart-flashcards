const flashcards = []; // { student_id, question, answer, subject }

function addFlashcard(card) {
  flashcards.push(card);
}

function getFlashcardsByStudent(studentId) {
  return flashcards.filter((fc) => fc.student_id === studentId);
}

module.exports = { addFlashcard, getFlashcardsByStudent };

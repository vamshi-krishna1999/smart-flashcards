const subjectKeywords = {
  Physics: ["newton", "gravity", "acceleration", "force", "velocity", "energy"],
  Biology: ["photosynthesis", "cell", "dna", "genetics", "organism", "biology"],
  Chemistry: ["atom", "molecule", "reaction", "acid", "base", "compound"],
  Mathematics: ["algebra", "geometry", "calculus", "theorem", "equation", "probability"],
  History: ["war", "revolution", "king", "empire", "history", "treaty"]
};

function detectSubject(text) {
  const lowerText = text.toLowerCase();
  for (let subject in subjectKeywords) {
    if (subjectKeywords[subject].some(keyword => lowerText.includes(keyword))) {
      return subject;
    }
  }
  return "General";
}

module.exports = { detectSubject };

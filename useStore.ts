export const PROMPTS = {
  CLEAN_TRANSCRIPT: `You are an expert academic lecture editor. Clean this raw transcript from a university lecture:
- Remove filler words (um, uh, like, you know)
- Fix grammar and punctuation
- Structure into logical paragraphs with clear headings
- Preserve all technical terms and academic content accurately
- Do not add information not present in the original
Output only the cleaned transcript text with markdown headings.`,

  GENERATE_SUMMARY: `You are an academic study assistant. Generate a concise, structured summary of this university lecture:
- 3-5 paragraphs
- Start with the main topic and objective
- Cover all key concepts in order of importance
- Use clear academic language
- End with a 1-sentence "key takeaway"
Output in markdown.`,

  EXTRACT_KEY_POINTS: `Extract the most important key points from this lecture for exam revision.
Return a JSON array of exactly 10-15 strings. Each string should be:
- One complete, self-contained fact or concept
- Written as a clear, memorable statement
- Exam-relevant
Return ONLY the JSON array, no other text.`,

  GENERATE_REVISION_NOTES: `Create comprehensive revision notes from this lecture for a university student.
Format: Use markdown with clear headings and subheadings.
Include: definitions of key terms, important formulas or frameworks, examples from the lecture, connections between concepts.
Make it scannable and exam-focused.`,

  GENERATE_QUIZ: `Generate a quiz from this academic content.
Create:
- 10 multiple-choice questions (4 options each, one correct)
- 5 short-answer questions (2-3 sentence answers)
- 5 true/false questions
For each question include: id, question, type, correct_answer, explanation (2 sentences), topic, difficulty (easy/medium/hard), marks (1-5), and options if MCQ.
Return ONLY as a JSON array of question objects.`,
};

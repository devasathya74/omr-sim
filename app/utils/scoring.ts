import type { AttemptData, AttemptStats, UserAnswers } from '~/types/omr';

export function calculateScore(
  attempt: AttemptData,
  answerKey: UserAnswers
): AttemptStats {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  
  const userAnswers = attempt.answers || {};
  
  for (let i = 1; i <= attempt.numQuestions; i++) {
    const questionKey = `q${i}`;
    const userAnswer = userAnswers[questionKey];
    const correctAnswer = answerKey[questionKey];
    
    if (!userAnswer) {
      skipped++;
    } else if (userAnswer === correctAnswer) {
      correct++;
    } else {
      wrong++;
    }
  }
  
  const totalScore = (
    correct - (wrong * (parseFloat(String(attempt.negativeMarks)) || 0))
  ).toFixed(2);
  
  return {
    c: correct,
    w: wrong,
    s: skipped,
    totalScore
  };
}

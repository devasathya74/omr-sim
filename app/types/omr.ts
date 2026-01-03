export interface UserAnswers {
  [key: string]: string;
}

export interface QuestionTimings {
  [key: string]: number;
}

export interface AttemptData {
  id?: string;
  userId: string;
  attemptNumber: number;
  numQuestions: number;
  answers: UserAnswers;
  questionTimings: QuestionTimings;
  negativeMarks: number;
  numOptions: number;
  timeTaken: number;
  totalSessionTime: number;
  idleTime: number;
  date: string;
  timestamp: string;
  fedAnswers?: UserAnswers;
  aiAnalysis?: string;
}

export interface AttemptStats {
  c: number; // correct
  w: number; // wrong
  s: number; // skipped
  totalScore: string;
}

export interface QuizConfig {
  numQuestions: number;
  timeLimitMinutes: number;
  negativeMarks: number;
  numOptions: number;
}

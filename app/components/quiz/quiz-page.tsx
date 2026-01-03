import { useState, useEffect, useRef } from 'react';
import { useAuth } from '~/hooks/use-auth';
import { addDoc, collection } from 'firebase/firestore';
import { db, ATTEMPTS_COLLECTION_PATH } from '~/lib/firebase';
import { formatTime } from '~/utils/time';
import type { QuizConfig, UserAnswers, QuestionTimings } from '~/types/omr';
import { QuestionList } from './question-list';
import { ConfirmDialog } from './confirm-dialog';
import styles from './quiz-page.module.css';

interface QuizPageProps {
  config: QuizConfig;
  onComplete: () => void;
  onError: (message: string) => void;
  onSuccess: (message: string) => void;
}

export function QuizPage({ config, onComplete, onError, onSuccess }: QuizPageProps) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [questionTimings, setQuestionTimings] = useState<QuestionTimings>({});
  const [timeLeft, setTimeLeft] = useState(config.timeLimitMinutes * 60);
  const [showQuestionList, setShowQuestionList] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const timings: QuestionTimings = {};
    for (let i = 1; i <= config.numQuestions; i++) {
      timings[`q${i}`] = 0;
    }
    setQuestionTimings(timings);
  }, [config.numQuestions]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });

      setQuestionTimings((prev) => ({
        ...prev,
        [`q${currentQuestionIndex + 1}`]: (prev[`q${currentQuestionIndex + 1}`] || 0) + 1,
      }));
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentQuestionIndex]);

  const handleAutoSubmit = async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    await saveQuiz(true);
  };

  const saveQuiz = async (auto = false) => {
    if (!user) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    const activeTime = Object.values(questionTimings).reduce((a, b) => a + b, 0);
    const totalSessionTime = config.timeLimitMinutes * 60 - timeLeft;

    const data = {
      userId: user.uid,
      attemptNumber: Date.now(),
      numQuestions: config.numQuestions,
      answers: userAnswers,
      questionTimings,
      negativeMarks: config.negativeMarks,
      numOptions: config.numOptions,
      timeTaken: activeTime,
      totalSessionTime,
      idleTime: Math.max(0, totalSessionTime - activeTime),
      date: new Date().toLocaleDateString(),
      timestamp: new Date().toISOString(),
    };

    try {
      await addDoc(collection(db, ATTEMPTS_COLLECTION_PATH), data);
      if (auto) {
        onSuccess('समय समाप्त! परीक्षा सहेजी गई।');
      } else {
        onSuccess('सफलतापूर्वक जमा किया गया!');
      }
      onComplete();
    } catch (error) {
      console.error('Save error:', error);
      onError('परीक्षा सहेजने में विफल');
    }
  };

  const handleAnswer = (answer: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [`q${currentQuestionIndex + 1}`]: answer,
    }));
  };

  const handleClearAnswer = () => {
    setUserAnswers((prev) => {
      const newAnswers = { ...prev };
      delete newAnswers[`q${currentQuestionIndex + 1}`];
      return newAnswers;
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < config.numQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleJumpToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
    setShowQuestionList(false);
  };

  const progressPercentage = Math.round((Object.keys(userAnswers).length / config.numQuestions) * 100);
  const currentQuestionTime = questionTimings[`q${currentQuestionIndex + 1}`] || 0;
  const options = ['A', 'B', 'C', 'D', 'E'].slice(0, config.numOptions);
  const currentAnswer = userAnswers[`q${currentQuestionIndex + 1}`];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.timerBox}>
          <svg xmlns="http://www.w3.org/2000/svg" className={styles.timerIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className={styles.timer}>{formatTime(timeLeft)}</span>
        </div>
        <button onClick={() => setShowQuestionList(true)} className={styles.listBtn} title="Question Map">
          <svg xmlns="http://www.w3.org/2000/svg" className={styles.listIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <span className={styles.listBtnText}>Question Map</span>
        </button>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <span className={styles.progressLabel}>Progress</span>
          <span className={styles.progressText}>{progressPercentage}%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progressPercentage}%` }} />
        </div>
      </div>

      <div className={styles.quizCard}>
        <div className={styles.questionNumber}>{currentQuestionIndex + 1}</div>
        <div className={styles.optionsGrid}>
          {options.map((option) => (
            <div key={option} className={styles.option}>
              <input
                type="radio"
                id={`opt-${option}`}
                name={`q${currentQuestionIndex + 1}`}
                value={option}
                checked={currentAnswer === option}
                onChange={() => handleAnswer(option)}
                className={styles.optionInput}
              />
              <label htmlFor={`opt-${option}`} className={styles.optionLabel}>
                {option}
              </label>
            </div>
          ))}
        </div>
        <button onClick={handleClearAnswer} className={styles.clearBtn}>
          Clear Choice
        </button>
      </div>

      <div className={styles.navigation}>
        <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className={styles.navBtn}>
          Prev
        </button>
        <div className={styles.timeDisplay}>Time: {formatTime(currentQuestionTime)}</div>
        <button onClick={handleNext} disabled={currentQuestionIndex === config.numQuestions - 1} className={styles.navBtn}>
          Next
        </button>
      </div>

      <div className={styles.submitSection}>
        <button onClick={() => setShowConfirm(true)} className={styles.submitBtn}>
          Submit Exam
        </button>
      </div>

      {showQuestionList && (
        <QuestionList
          totalQuestions={config.numQuestions}
          currentIndex={currentQuestionIndex}
          answers={userAnswers}
          onJump={handleJumpToQuestion}
          onClose={() => setShowQuestionList(false)}
        />
      )}

      {showConfirm && (
        <ConfirmDialog
          message="Submit Exam?"
          onConfirm={() => {
            setShowConfirm(false);
            saveQuiz();
          }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

import { useState } from 'react';
import { useAuth } from '~/hooks/use-auth';
import type { QuizConfig } from '~/types/omr';
import { MotivationCard } from './motivation-card';
import { StrategyCard } from './strategy-card';
import styles from './dashboard.module.css';

interface DashboardProps {
  onStartQuiz: (config: QuizConfig) => void;
  onShowHistory: () => void;
  onError: (message: string) => void;
}

export function Dashboard({ onStartQuiz, onShowHistory, onError }: DashboardProps) {
  const { user } = useAuth();
  const [numQuestions, setNumQuestions] = useState(160);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState(120);
  const [negativeMarks, setNegativeMarks] = useState(0.25);
  const [numOptions, setNumOptions] = useState(4);

  const handleStart = () => {
    onStartQuiz({
      numQuestions,
      timeLimitMinutes,
      negativeMarks,
      numOptions,
    });
  };

  const questionOptions = [];
  for (let i = 5; i <= 200; i += 5) {
    questionOptions.push(i);
  }

  return (
    <div className={styles.container}>
      {user && !user.isAnonymous && (
        <MotivationCard />
      )}

      <div className={styles.configSection}>
        <div className={styles.header}>
          <div className={styles.headerIcon}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
              <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.8L18 11v9h-2v-6h-8v6H6v-9l6-5.2z"/>
            </svg>
          </div>
          <h1 className={styles.title}>अपना टेस्ट कॉन्फ़िगर करें</h1>
          <p className={styles.subtitle}>अपनी परीक्षा सेटिंग्स को अनुकूलित करें और परीक्षा शुरू करें</p>
        </div>

        {user && !user.isAnonymous && (
          <StrategyCard onError={onError} />
        )}

        <div className={styles.grid}>
          <div className={styles.card}>
            <label className={styles.label}>Total Questions</label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
              className={styles.select}
            >
              {questionOptions.map((num) => (
                <option key={num} value={num}>
                  {num} Questions
                </option>
              ))}
            </select>
          </div>

          <div className={styles.card}>
            <label className={styles.label}>Duration (Min)</label>
            <input
              type="number"
              value={timeLimitMinutes}
              onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
              min={5}
              className={styles.input}
            />
          </div>

          <div className={styles.card}>
            <label className={styles.label}>Scoring</label>
            <div className={styles.scoringGrid}>
              <input
                type="number"
                value={negativeMarks}
                onChange={(e) => setNegativeMarks(Number(e.target.value))}
                step={0.01}
                placeholder="Neg."
                className={styles.input}
              />
              <select
                value={numOptions}
                onChange={(e) => setNumOptions(Number(e.target.value))}
                className={styles.select}
              >
                <option value={4}>4 Opts</option>
                <option value={5}>5 Opts</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={handleStart} className={styles.primaryBtn}>
            Start Simulation
          </button>
          <button onClick={onShowHistory} className={styles.secondaryBtn}>
            History
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import type { AttemptData, UserAnswers } from '~/types/omr';
import styles from './feed-answers-modal.module.css';

interface FeedAnswersModalProps {
  attempt: AttemptData;
  onSave: (attemptId: string, key: UserAnswers, numOptions: number) => void;
  onClose: () => void;
}

export function FeedAnswersModal({ attempt, onSave, onClose }: FeedAnswersModalProps) {
  const [numOptions, setNumOptions] = useState(attempt.numOptions || 4);
  const [answerKey, setAnswerKey] = useState<UserAnswers>(attempt.fedAnswers || {});

  const handleAnswer = (questionNum: number, answer: string) => {
    setAnswerKey((prev) => ({
      ...prev,
      [`q${questionNum}`]: answer,
    }));
  };

  const handleSubmit = () => {
    if (!attempt.id) return;
    onSave(attempt.id, answerKey, numOptions);
  };

  const options = ['A', 'B', 'C', 'D', 'E'].slice(0, numOptions);
  const questions = Array.from({ length: attempt.numQuestions }, (_, i) => i + 1);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h3 className={styles.title}>
              Key for {new Date(attempt.timestamp).toLocaleDateString()}
            </h3>
            <select
              value={numOptions}
              onChange={(e) => setNumOptions(Number(e.target.value))}
              className={styles.select}
            >
              <option value={3}>3 Options</option>
              <option value={4}>4 Options</option>
              <option value={5}>5 Options</option>
            </select>
          </div>
          <button onClick={onClose} className={styles.closeBtn}>
            ✖
          </button>
        </div>

        <div className={styles.content}>
          {questions.map((num) => (
            <div key={num} className={styles.questionRow}>
              <span className={styles.questionLabel}>Q{num}</span>
              <div className={styles.options}>
                {options.map((option) => {
                  const isChecked = answerKey[`q${num}`] === option;
                  return (
                    <div key={option} className={styles.option}>
                      <input
                        type="radio"
                        id={`feed-q${num}-${option}`}
                        name={`feed-q${num}`}
                        value={option}
                        checked={isChecked}
                        onChange={() => handleAnswer(num, option)}
                        className={styles.optionInput}
                      />
                      <label htmlFor={`feed-q${num}-${option}`} className={styles.optionLabel}>
                        {option}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <button onClick={handleSubmit} className={styles.saveBtn}>
            Calculate Score
          </button>
        </div>
      </div>
    </div>
  );
}

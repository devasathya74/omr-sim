import type { UserAnswers } from '~/types/omr';
import styles from './question-list.module.css';

interface QuestionListProps {
  totalQuestions: number;
  currentIndex: number;
  answers: UserAnswers;
  onJump: (index: number) => void;
  onClose: () => void;
}

export function QuestionList({ totalQuestions, currentIndex, answers, onJump, onClose }: QuestionListProps) {
  const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Question Map</h3>
          <button onClick={onClose} className={styles.closeBtn}>✖</button>
        </div>
        
        <div className={styles.grid}>
          {questions.map((num) => {
            const index = num - 1;
            const isAnswered = !!answers[`q${num}`];
            const isCurrent = index === currentIndex;
            
            return (
              <button
                key={num}
                onClick={() => onJump(index)}
                className={`${styles.item} ${
                  isCurrent ? styles.current :
                  isAnswered ? styles.answered :
                  styles.unanswered
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
        
        <div className={styles.legend}>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--color-success-9)' }} />
            Done
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--color-neutral-5)' }} />
            Todo
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--color-accent-9)' }} />
            Now
          </span>
        </div>
      </div>
    </div>
  );
}

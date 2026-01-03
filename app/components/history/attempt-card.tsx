import type { AttemptData } from '~/types/omr';
import { calculateScore } from '~/utils/scoring';
import { formatTime } from '~/utils/time';
import styles from './attempt-card.module.css';

interface AttemptCardProps {
  attempt: AttemptData;
  onViewReport: () => void;
  onFeedAnswers: () => void;
  onDelete: () => void;
}

export function AttemptCard({ attempt, onViewReport, onFeedAnswers, onDelete }: AttemptCardProps) {
  const hasKey = !!attempt.fedAnswers;
  const stats = hasKey ? calculateScore(attempt, attempt.fedAnswers!) : null;

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.header}>
          <h4 className={styles.date}>{new Date(attempt.timestamp).toLocaleDateString()}</h4>
          <span className={hasKey ? styles.badgeScored : styles.badgePending}>
            {hasKey ? 'Scored' : 'Pending'}
          </span>
        </div>
        <div className={styles.details}>
          {attempt.numQuestions} Qs • {formatTime(attempt.timeTaken)} Active
        </div>
      </div>

      <div className={styles.actions}>
        {stats && (
          <div className={styles.score}>
            <div className={styles.scoreValue}>{stats.totalScore}</div>
            <div className={styles.scoreLabel}>Score</div>
          </div>
        )}
        
        <div className={styles.buttons}>
          <button onClick={onFeedAnswers} className={styles.keyBtn}>
            Key
          </button>
          <button onClick={onViewReport} className={styles.reportBtn}>
            Report
          </button>
          <button onClick={onDelete} className={styles.deleteBtn}>
            Del
          </button>
        </div>
      </div>
    </div>
  );
}

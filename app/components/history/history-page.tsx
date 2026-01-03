import { useState, useEffect } from 'react';
import { useAuth } from '~/hooks/use-auth';
import { collection, query, where, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, ATTEMPTS_COLLECTION_PATH } from '~/lib/firebase';
import type { AttemptData } from '~/types/omr';
import { AttemptCard } from './attempt-card';
import { ReportModal } from './report-modal';
import { FeedAnswersModal } from './feed-answers-modal';
import { ConfirmDialog } from '../quiz/confirm-dialog';
import styles from './history-page.module.css';

interface HistoryPageProps {
  onBack: () => void;
  onError: (message: string) => void;
  onSuccess: (message: string) => void;
}

export function HistoryPage({ onBack, onError, onSuccess }: HistoryPageProps) {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<AttemptData[]>([]);
  const [selectedAttempt, setSelectedAttempt] = useState<AttemptData | null>(null);
  const [feedAttempt, setFeedAttempt] = useState<AttemptData | null>(null);
  const [deleteAttempt, setDeleteAttempt] = useState<AttemptData | null>(null);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, ATTEMPTS_COLLECTION_PATH),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: AttemptData[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as AttemptData);
      });
      data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setAttempts(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async () => {
    if (!deleteAttempt?.id) return;

    try {
      await deleteDoc(doc(db, ATTEMPTS_COLLECTION_PATH, deleteAttempt.id));
      setDeleteAttempt(null);
      onSuccess('प्रयास सफलतापूर्वक हटाया गया!');
    } catch (error) {
      console.error('Delete error:', error);
      onError('Failed to delete attempt');
    }
  };

  const handleSaveKey = async (attemptId: string, key: any, numOptions: number) => {
    try {
      await updateDoc(doc(db, ATTEMPTS_COLLECTION_PATH, attemptId), {
        fedAnswers: key,
        numOptions
      });
      setFeedAttempt(null);
      onSuccess('उत्तर कुंजी सफलतापूर्वक सहेजी गई!');
    } catch (error) {
      console.error('Save key error:', error);
      onError('Failed to save answer key');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Attempt History</h2>
        <button onClick={onBack} className={styles.backBtn}>
          Back to Dashboard
        </button>
      </div>

      <div className={styles.grid}>
        {attempts.length === 0 && (
          <p className={styles.empty}>No attempts found.</p>
        )}
        
        {attempts.map((attempt) => (
          <AttemptCard
            key={attempt.id}
            attempt={attempt}
            onViewReport={() => setSelectedAttempt(attempt)}
            onFeedAnswers={() => setFeedAttempt(attempt)}
            onDelete={() => setDeleteAttempt(attempt)}
          />
        ))}
      </div>

      {selectedAttempt && (
        <ReportModal
          attempt={selectedAttempt}
          onClose={() => setSelectedAttempt(null)}
          onError={onError}
        />
      )}

      {feedAttempt && (
        <FeedAnswersModal
          attempt={feedAttempt}
          onSave={handleSaveKey}
          onClose={() => setFeedAttempt(null)}
        />
      )}

      {deleteAttempt && (
        <ConfirmDialog
          message="Delete this attempt?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteAttempt(null)}
        />
      )}
    </div>
  );
}

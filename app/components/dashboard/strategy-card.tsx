import { useState, useEffect } from 'react';
import { useAuth } from '~/hooks/use-auth';
import { generateStudyStrategy } from '~/utils/content-generator';
import styles from './strategy-card.module.css';

interface StrategyCardProps {
  onError: (message: string) => void;
}

export function StrategyCard({ onError }: StrategyCardProps) {
  const { user } = useAuth();
  const [examName, setExamName] = useState('');
  const [strategy, setStrategy] = useState('');
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(true);

  useEffect(() => {
    if (!user || user.isAnonymous) return;

    const key = `omr_strategy_${user.uid}`;
    const cached = localStorage.getItem(key);
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;

    if (cached) {
      const data = JSON.parse(cached);
      if (now - data.timestamp < oneDay) {
        setStrategy(data.text);
        setShowInput(false);
      }
    }
  }, [user]);

  const handleGenerate = async () => {
    if (!examName.trim()) {
      onError('Please enter an exam name');
      return;
    }

    setLoading(true);
    try {
      // Simulate slight delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const generatedStrategy = generateStudyStrategy(examName);
      const formattedHtml = `${generatedStrategy}<div style="margin-top: 1rem;"><small class="${styles.footnote}">📌 Strategy updates daily based on best practices</small></div>`;

      localStorage.setItem(`omr_strategy_${user?.uid}`, JSON.stringify({
        timestamp: Date.now(),
        text: formattedHtml
      }));

      setStrategy(formattedHtml);
      setShowInput(false);
    } catch (error) {
      console.error('Strategy error:', error);
      onError('Failed to generate strategy. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.isAnonymous) return null;

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.textSection}>
          <h2 className={styles.title}>AI Pariksha Ranneeti ✨</h2>
          <p className={styles.subtitle}>
            Apna lakshya (target exam) batayein, aur humare AI Professor se personalized study strategy prapt karein.
          </p>

          {showInput && (
            <div className={styles.inputGroup}>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                placeholder="Exam Name (e.g. UPSC, JEE, NEET)..."
                className={styles.input}
                disabled={loading}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !loading) {
                    handleGenerate();
                  }
                }}
              />
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={styles.button}
              >
                {loading ? '⏳ Generating...' : '🚀 Generate'}
              </button>
            </div>
          )}
        </div>

        {strategy && (
          <div
            className={styles.output}
            dangerouslySetInnerHTML={{ __html: strategy }}
          />
        )}
      </div>
    </div>
  );
}

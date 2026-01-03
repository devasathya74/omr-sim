import { useState } from 'react';
import { useAuth } from '~/hooks/use-auth';
import type { AttemptData } from '~/types/omr';
import { calculateScore } from '~/utils/scoring';
import { formatTime } from '~/utils/time';
import { generateAIInsights } from '~/utils/report-generator';
import { updateDoc, doc } from 'firebase/firestore';
import { db, ATTEMPTS_COLLECTION_PATH } from '~/lib/firebase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import styles from './report-modal.module.css';

interface ReportModalProps {
  attempt: AttemptData;
  onClose: () => void;
  onError: (message: string) => void;
}

export function ReportModal({ attempt, onClose, onError }: ReportModalProps) {
  const { user } = useAuth();
  const [aiAnalysis, setAiAnalysis] = useState(attempt.aiAnalysis || '');
  const [loadingAi, setLoadingAi] = useState(false);

  const stats = attempt.fedAnswers ? calculateScore(attempt, attempt.fedAnswers) : null;

  // Prepare data for graphs
  const prepareGraphData = () => {
    const data = [];
    for (let i = 1; i <= attempt.numQuestions; i++) {
      const qKey = `q${i}`;
      const userAnswer = attempt.answers[qKey];
      const correctAnswer = attempt.fedAnswers?.[qKey];
      const timeTaken = attempt.questionTimings[qKey] || 0;
      
      let accuracy = 0;
      if (attempt.fedAnswers) {
        if (!userAnswer) {
          accuracy = 0; // Skipped
        } else if (userAnswer === correctAnswer) {
          accuracy = 100; // Correct
        } else {
          accuracy = -25; // Wrong (for visualization)
        }
      }
      
      data.push({
        question: i,
        time: timeTaken,
        accuracy: accuracy,
        label: `Q${i}`,
      });
    }
    return data;
  };

  const graphData = prepareGraphData();

  const handleGetAiInsights = async () => {
    if (!stats) return;
    if (user?.isAnonymous) {
      onError('AI features are for registered users only.');
      return;
    }

    setLoadingAi(true);
    try {
      // Simulate slight delay for better UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const insights = generateAIInsights(attempt.numQuestions, attempt.timeTaken, stats);
      const formattedAnalysis = `<div style="margin-bottom: 1rem;"><strong>🤖 AI Professor ka Vishleshan</strong></div>${insights}`;
      
      setAiAnalysis(formattedAnalysis);

      if (attempt.id) {
        await updateDoc(doc(db, ATTEMPTS_COLLECTION_PATH, attempt.id), { aiAnalysis: formattedAnalysis });
      }
    } catch (error) {
      console.error('AI analysis error:', error);
      onError('Failed to generate insights. Please try again.');
    } finally {
      setLoadingAi(false);
    }
  };

  const renderQuestionGrid = () => {
    const grid = [];
    for (let i = 1; i <= attempt.numQuestions; i++) {
      const qKey = `q${i}`;
      const userAnswer = attempt.answers[qKey];
      const correctAnswer = attempt.fedAnswers?.[qKey];
      const timeTaken = attempt.questionTimings[qKey] || 0;

      let status = '';
      let statusText = '';
      if (!attempt.fedAnswers) {
        status = userAnswer ? styles.answered : styles.unanswered;
        statusText = userAnswer || '-';
      } else {
        if (!userAnswer) {
          status = styles.skipped;
          statusText = 'Skip';
        } else if (userAnswer === correctAnswer) {
          status = styles.correct;
          statusText = userAnswer;
        } else {
          status = styles.wrong;
          statusText = userAnswer;
        }
      }

      grid.push(
        <div key={i} className={`${styles.questionCell} ${status}`}>
          <div className={styles.cellHeader}>
            <span className={styles.cellNumber}>Q{i}</span>
            <span className={styles.cellTime}>{formatTime(timeTaken)}</span>
          </div>
          {attempt.fedAnswers && userAnswer && userAnswer !== correctAnswer ? (
            <>
              <div className={styles.userAnswerSection}>
                <span className={styles.userAnswerLabel}>आपका जवाब:</span>
                <div className={styles.cellAnswer}>{statusText}</div>
              </div>
              <div className={styles.cellCorrectAnswer}>
                <span className={styles.correctLabel}>सही जवाब:</span>
                <span className={styles.correctValue}>{correctAnswer}</span>
              </div>
            </>
          ) : (
            <div className={styles.cellAnswer}>{statusText}</div>
          )}
        </div>
      );
    }
    return grid;
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Performance Report</h3>
          <button onClick={onClose} className={styles.closeBtn}>
            ✖
          </button>
        </div>

        {stats && (
          <>
            <div className={styles.summary}>
              <div className={styles.statCard}>
                <div className={styles.statValue} style={{ color: 'var(--color-success-9)' }}>
                  {stats.c}
                </div>
                <div className={styles.statLabel}>Correct</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statValue} style={{ color: 'var(--color-error-9)' }}>
                  {stats.w}
                </div>
                <div className={styles.statLabel}>Wrong</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statValue} style={{ color: 'var(--color-accent-9)' }}>
                  {stats.s}
                </div>
                <div className={styles.statLabel}>Skip</div>
              </div>
              <div className={`${styles.statCard} ${styles.totalCard}`}>
                <div className={styles.statValue}>{stats.totalScore}</div>
                <div className={styles.statLabel}>Total</div>
              </div>
            </div>

            <div className={styles.graphsSection}>
              <div className={styles.graphCard}>
                <h4 className={styles.graphTitle}>प्रत्येक प्रश्न पर समय (सेकंड)</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={graphData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-4)" />
                    <XAxis 
                      dataKey="label" 
                      tick={{ fontSize: 10 }}
                      stroke="var(--color-neutral-8)"
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      stroke="var(--color-neutral-8)"
                      label={{ value: 'समय (सेकंड)', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'var(--color-neutral-1)', 
                        border: '1px solid var(--color-neutral-4)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Bar dataKey="time" fill="#667eea" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className={styles.graphCard}>
                <h4 className={styles.graphTitle}>सटीकता प्रवृत्ति</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={graphData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-neutral-4)" />
                    <XAxis 
                      dataKey="label" 
                      tick={{ fontSize: 10 }}
                      stroke="var(--color-neutral-8)"
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      stroke="var(--color-neutral-8)"
                      domain={[-30, 100]}
                      label={{ value: 'सटीकता', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'var(--color-neutral-1)', 
                        border: '1px solid var(--color-neutral-4)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      formatter={(value: any) => {
                        if (value === 100) return ['सही', 'सटीकता'];
                        if (value === -25) return ['गलत', 'सटीकता'];
                        return ['छोड़ा', 'सटीकता'];
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#30a46c" 
                      strokeWidth={2}
                      dot={{ fill: '#30a46c', r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {stats && !user?.isAnonymous && (
          <div className={styles.aiSection}>
            {!aiAnalysis && (
              <button
                onClick={handleGetAiInsights}
                disabled={loadingAi}
                className={styles.aiBtn}
              >
                {loadingAi ? 'Analyzing...' : 'AI Professor Insights (Hindi) ✨'}
              </button>
            )}
            {aiAnalysis && (
              <div
                className={styles.aiContent}
                dangerouslySetInnerHTML={{ __html: aiAnalysis }}
              />
            )}
          </div>
        )}

        <div className={styles.questionGrid}>{renderQuestionGrid()}</div>
      </div>
    </div>
  );
}

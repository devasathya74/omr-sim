import { useState, useEffect } from 'react';
import { useAuth } from '~/hooks/use-auth';
import { getMotivationalQuote } from '~/utils/content-generator';
import styles from './motivation-card.module.css';

export function MotivationCard() {
  const { user } = useAuth();
  const [quote, setQuote] = useState('');

  useEffect(() => {
    if (!user || user.isAnonymous) return;

    // Get daily quote based on user ID and current date
    const dailyQuote = getMotivationalQuote(user.uid);
    setQuote(`"${dailyQuote}"`);
  }, [user]);

  if (!user || user.isAnonymous) return null;

  return (
    <div className={styles.container}>
      <div className={styles.icon}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="60" height="60">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>
      </div>
      <div>
        <h3 className={styles.title}>आज का प्रेरणादायक विचार</h3>
        <p className={styles.quote}>
          {quote || '"Mehnat hi safalta ki kunji hai."'}
        </p>
      </div>
    </div>
  );
}

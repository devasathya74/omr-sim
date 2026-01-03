import { useState, type FormEvent } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '~/lib/firebase';
import styles from './auth-forms.module.css';

interface ForgotPasswordProps {
  onBack: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export function ForgotPassword({ onBack, onSuccess, onError }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await sendPasswordResetEmail(auth, email);
      onSuccess('पासवर्ड रीसेट लिंक आपके ईमेल पर भेज दिया गया है।');
      setTimeout(() => onBack(), 2000);
    } catch (error: any) {
      onError(error.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.sidebar}>
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🔑</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
            पासवर्ड रीसेट
          </h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.95, lineHeight: '1.8', textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)' }}>
            अपना ईमेल दर्ज करें और हम आपको पासवर्ड रीसेट लिंक भेजेंगे।
          </p>
        </div>
      </div>
      <div className={styles.formWrapper}>
        <div className={styles.header}>
          <h2 className={styles.title}>पासवर्ड भूल गए?</h2>
          <p className={styles.subtitle}>चिंता न करें, हम आपकी मदद करेंगे।</p>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            placeholder="student@example.com"
            required
            disabled={loading}
          />
          <button type="submit" className={styles.primaryButton} disabled={loading}>
            {loading ? 'भेजा जा रहा है...' : 'रीसेट लिंक भेजें'}
          </button>
          
          <button
            type="button"
            onClick={onBack}
            className={styles.secondaryButton}
            disabled={loading}
          >
            लॉगिन पर वापस जाएं
          </button>
        </form>
      </div>
    </section>
  );
}

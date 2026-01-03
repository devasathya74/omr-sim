import { useState, type FormEvent } from 'react';
import { signInWithEmailAndPassword, signInAnonymously } from 'firebase/auth';
import { auth } from '~/lib/firebase';
import styles from './auth-forms.module.css';

interface LoginFormProps {
  onShowSignup: () => void;
  onShowForgotPassword: () => void;
  onError: (message: string) => void;
}

export function LoginForm({ onShowSignup, onShowForgotPassword, onError }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      onError(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAnonLogin = async () => {
    setLoading(true);
    try {
      await signInAnonymously(auth);
    } catch (error: any) {
      onError(error.message || 'Anonymous login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.sidebar}>
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white' }}>
          <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🎯</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem', textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
            परीक्षा की तैयारी का सबसे बेहतर मंच
          </h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.95, lineHeight: '1.8', textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)' }}>
            अपनी OMR शीट पर अभ्यास करें, प्रदर्शन का विश्लेषण करें, और गति में सुधार करें।
          </p>
        </div>
      </div>
      <div className={styles.formWrapper}>
        <div className={styles.header}>
          <h2 className={styles.title}>वापस आपका स्वागत है</h2>
          <p className={styles.subtitle}>साइन इन करने के लिए अपना विवरण दर्ज करें।</p>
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
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            placeholder="••••••••"
            required
            disabled={loading}
          />
          <button type="submit" className={styles.primaryButton} disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
          
          <button
            type="button"
            onClick={onShowForgotPassword}
            className={styles.forgotButton}
            disabled={loading}
          >
            पासवर्ड भूल गए?
          </button>
          
          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <span className={styles.dividerText}>Or</span>
            <div className={styles.dividerLine} />
          </div>
          
          <button
            type="button"
            onClick={handleAnonLogin}
            className={styles.secondaryButton}
            disabled={loading}
          >
            Continue as Guest
          </button>
        </form>
        
        <p className={styles.footer}>
          Don't have an account?{' '}
          <button onClick={onShowSignup} className={styles.link}>
            Sign up free
          </button>
        </p>
      </div>
    </section>
  );
}

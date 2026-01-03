import { useState, type FormEvent } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '~/lib/firebase';
import styles from './auth-forms.module.css';

interface SignupFormProps {
  onShowLogin: () => void;
  onError: (message: string) => void;
  onSuccess: (message: string) => void;
}

export function SignupForm({ onShowLogin, onError, onSuccess }: SignupFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      await updateProfile(userCredential.user, {
        displayName: name
      });
      
      // Save additional user data to Firestore
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        name,
        mobile,
        email,
        createdAt: new Date().toISOString(),
      });
      
      onSuccess('खाता सफलतापूर्वक बनाया गया!');
    } catch (error: any) {
      onError(error.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.signupContainer}>
      <div className={styles.signupHeader}>
        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🚀</div>
        <h2 className={styles.signupTitle}>खाता बनाएं</h2>
        <p style={{ color: 'var(--color-neutral-10)', fontSize: '1.125rem', marginTop: '0.75rem' }}>
          सफलता की यात्रा आज से शुरू करें
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
          placeholder="Full Name"
          required
          disabled={loading}
        />
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className={styles.input}
          placeholder="Mobile Number"
          required
          disabled={loading}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
          placeholder="Email Address"
          required
          disabled={loading}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          placeholder="Password"
          required
          minLength={6}
          disabled={loading}
        />
        <button type="submit" className={styles.primaryButton} disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
      
      <p className={styles.footer}>
        Already have an account?{' '}
        <button onClick={onShowLogin} className={styles.link}>
          Log in
        </button>
      </p>
    </section>
  );
}

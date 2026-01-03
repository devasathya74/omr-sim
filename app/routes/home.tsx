import { useState, useEffect } from 'react';
import { useAuth } from '~/hooks/use-auth';
import { signOut } from 'firebase/auth';
import { auth } from '~/lib/firebase';
import { LoginForm } from '~/components/auth/login-form';
import { SignupForm } from '~/components/auth/signup-form';
import { ForgotPassword } from '~/components/auth/forgot-password';
import { Dashboard } from '~/components/dashboard/dashboard';
import { QuizPage } from '~/components/quiz/quiz-page';
import { HistoryPage } from '~/components/history/history-page';
import { useToast } from '~/hooks/use-toast';
import styles from './home.module.css';
import type { QuizConfig } from '~/types/omr';

type View = 'login' | 'signup' | 'forgot-password' | 'dashboard' | 'quiz' | 'history';

export default function Home() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [view, setView] = useState<View>('login');
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);

  useEffect(() => {
    if (!loading) {
      setView(user ? 'dashboard' : 'login');
    }
  }, [user, loading]);

  const handleError = (message: string) => {
    toast({
      title: 'त्रुटि',
      description: message,
      variant: 'destructive',
    });
  };

  const handleSuccess = (message: string) => {
    toast({
      title: 'सफलता',
      description: message,
    });
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setView('login');
      toast({
        title: 'Success',
        description: 'Logged out successfully',
      });
    } catch (error: any) {
      handleError(error.message || 'Logout failed');
    }
  };

  const handleStartQuiz = (config: QuizConfig) => {
    setQuizConfig(config);
    setView('quiz');
  };

  const handleQuizComplete = () => {
    setView('dashboard');
    setQuizConfig(null);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  return (
    <div className={styles.root}>
      {/* Navbar */}
      <header className={styles.navbar}>
        <div className={styles.navbarContent}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" className={styles.logoSvg} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-3.85-.93-6.5-4.65-6.5-8.5V8.3l6.5-3.11 6.5 3.11v3.2c0 3.85-2.65 7.57-6.5 8.5z"/>
                <path d="M9.5 12.5l2 2 5-5-1.5-1.5-3.5 3.5-0.5-0.5z"/>
              </svg>
            </div>
            <span className={styles.logoText}>
              OMR<span className={styles.logoAccent}>Master</span>
            </span>
            {user && (
              <span className={styles.userId}>
                {user.isAnonymous ? 'Guest' : (user.displayName || user.email?.split('@')[0])}
              </span>
            )}
          </div>

          {user && (
            <div className={styles.navActions}>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {!user && view === 'login' && (
          <div className={styles.authContainer}>
            <LoginForm
              onShowSignup={() => setView('signup')}
              onShowForgotPassword={() => setView('forgot-password')}
              onError={handleError}
            />
          </div>
        )}

        {!user && view === 'signup' && (
          <div className={styles.authContainer}>
            <SignupForm
              onShowLogin={() => setView('login')}
              onError={handleError}
              onSuccess={handleSuccess}
            />
          </div>
        )}

        {!user && view === 'forgot-password' && (
          <div className={styles.authContainer}>
            <ForgotPassword
              onBack={() => setView('login')}
              onSuccess={handleSuccess}
              onError={handleError}
            />
          </div>
        )}

        {user && view === 'dashboard' && (
          <Dashboard
            onStartQuiz={handleStartQuiz}
            onShowHistory={() => setView('history')}
            onError={handleError}
          />
        )}

        {user && view === 'quiz' && quizConfig && (
          <QuizPage
            config={quizConfig}
            onComplete={handleQuizComplete}
            onError={handleError}
            onSuccess={handleSuccess}
          />
        )}

        {user && view === 'history' && (
          <HistoryPage
            onBack={() => setView('dashboard')}
            onError={handleError}
            onSuccess={handleSuccess}
          />
        )}
      </main>
    </div>
  );
}

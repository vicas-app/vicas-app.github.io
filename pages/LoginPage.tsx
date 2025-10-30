import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthAnimation from '../components/AuthAnimation';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      switch (err.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          setError('Invalid email or password. Please try again.');
          break;
        case 'auth/invalid-email':
          setError('Please enter a valid email address.');
          break;
        default:
          setError('An unexpected error occurred. Please try again later.');
          break;
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-center max-w-4xl w-full">
        <div className="hidden md:flex justify-center items-center">
          <AuthAnimation />
        </div>
        <div className="w-full">
          <div className="bg-surface dark:bg-dark_surface/50 border border-border dark:border-dark_border p-8 rounded-2xl shadow-xl w-full">
            <h2 className="text-center text-3xl font-extrabold text-textPrimary dark:text-dark_textPrimary mb-6">
              Admin Sign In
            </h2>
            <form className="space-y-6" onSubmit={handleSignIn}>
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm" role="alert">
                  {error}
                </div>
              )}
              <div>
                <label htmlFor="email-address" className="sr-only">Email address</label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary placeholder-textSecondary text-textPrimary dark:text-dark_textPrimary"
                  placeholder="Email address"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-lg focus:ring-primary focus:border-primary placeholder-textSecondary text-textPrimary dark:text-dark_textPrimary"
                  placeholder="Password"
                  disabled={isLoading}
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-dark transition-all duration-300 disabled:opacity-50"
                >
                  {isLoading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
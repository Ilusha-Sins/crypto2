import { FormEvent, useState } from 'react';
import { useAuth } from '../auth/useAuth';

type Props = {
  onSuccess?: () => void;
  onSwitchToRegister?: () => void;
};

export function LoginPage({ onSuccess, onSwitchToRegister }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-grid" />

      <section className="auth-card" aria-labelledby="auth-login-title">
        <div className="auth-card__brand">
          <div className="auth-card__brand-mark" aria-hidden="true">
            C
          </div>
          <span>CryptoDesk</span>
        </div>

        <h2 id="auth-login-title" className="auth-card__title">
          Welcome back
        </h2>
        <p className="auth-card__subtitle">
          Sign in to access your portfolio, charts and live market data.
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-login-email">
              Email
            </label>
            <div className="auth-input-wrap">
              <input
                id="auth-login-email"
                className="auth-input"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(error)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-login-password">
              Password
            </label>
            <div className="auth-input-wrap">
              <input
                id="auth-login-password"
                className="auth-input"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(error)}
                required
              />
            </div>
            <p className="auth-helper">Use at least 6 characters.</p>
          </div>

          {error ? (
            <p className="auth-error" role="alert">
              {error}
            </p>
          ) : null}

          <button
            className="auth-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="auth-spinner" aria-hidden="true" />
                <span>Signing in…</span>
              </>
            ) : (
              <span>Sign in</span>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account?{' '}
          <button type="button" className="link" onClick={onSwitchToRegister}>
            Create one
          </button>
        </div>
      </section>
    </div>
  );
}

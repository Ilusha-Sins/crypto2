import { FormEvent, useState } from 'react';
import { useAuth } from '../auth/useAuth';

type Props = {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
};

export function RegisterPage({ onSuccess, onSwitchToLogin }: Props) {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsSubmitting(true);
    try {
      await register(email, password);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Register failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-grid" />

      <section className="auth-card" aria-labelledby="auth-register-title">
        <div className="auth-card__brand">
          <div className="auth-card__brand-mark" aria-hidden="true">
            C
          </div>
          <span>CryptoDesk</span>
        </div>

        <h2 id="auth-register-title" className="auth-card__title">
          Create your account
        </h2>
        <p className="auth-card__subtitle">
          Start trading in minutes — practice on testnet or go live.
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-register-email">
              Email
            </label>
            <div className="auth-input-wrap">
              <input
                id="auth-register-email"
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
            <label className="auth-label" htmlFor="auth-register-password">
              Password
            </label>
            <div className="auth-input-wrap">
              <input
                id="auth-register-password"
                className="auth-input"
                type="password"
                autoComplete="new-password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(error)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="auth-register-confirm">
              Confirm password
            </label>
            <div className="auth-input-wrap">
              <input
                id="auth-register-confirm"
                className="auth-input"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat the password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                aria-invalid={Boolean(error)}
                required
              />
            </div>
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
                <span>Creating account…</span>
              </>
            ) : (
              <span>Create account</span>
            )}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{' '}
          <button type="button" className="link" onClick={onSwitchToLogin}>
            Sign in
          </button>
        </div>
      </section>
    </div>
  );
}

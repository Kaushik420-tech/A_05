import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'react-toastify';
import { CloseIcon } from './Icons.jsx';
import Brand from './Brand.jsx';

const copy = {
  signin: {
    eyebrow: 'Welcome back',
    title: 'Sign in to DevStack',
    description: 'Return to your saved ideas and keep building the stack that fits your next project.',
    submit: 'Sign In',
    switchPrompt: 'New to DevStack?',
    switchAction: 'Create an account',
  },
  signup: {
    eyebrow: 'Join DevStack',
    title: 'Create your account',
    description: 'Save your favourite tool combinations and make every new project easier to plan.',
    submit: 'Sign Up',
    switchPrompt: 'Already have an account?',
    switchAction: 'Sign in instead',
  },
};

export default function AuthDialog({ mode, onClose, onSwitchMode }) {
  const dialogRef = useRef(null);
  const firstFieldRef = useRef(null);
  const content = copy[mode];
  const isSignup = mode === 'signup';

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    document.body.classList.add('modal-open');
    firstFieldRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success(
      isSignup
        ? 'Account created. Welcome to DevStack!'
        : 'Welcome back. You are signed in for this demo.',
    );
    onClose();
  };

  return createPortal(
    <div
      className="auth-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-dialog-title"
        aria-describedby="auth-dialog-description"
      >
        <button type="button" className="auth-dialog__close" onClick={onClose} aria-label="Close dialog">
          <CloseIcon size={19} />
        </button>

        <Brand className="auth-dialog__brand" />

        <span className="auth-dialog__eyebrow">{content.eyebrow}</span>
        <h2 id="auth-dialog-title" className="auth-dialog__title">
          {content.title}
        </h2>
        <p id="auth-dialog-description" className="auth-dialog__description">
          {content.description}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="auth-field">
              <span>Full name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Alex Morgan"
                required
              />
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>
            <input
              ref={firstFieldRef}
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="auth-field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              placeholder={isSignup ? 'At least 6 characters' : 'Enter your password'}
              minLength={6}
              required
            />
          </label>

          <button type="submit" className="button button--primary auth-form__submit">
            {content.submit}
          </button>
        </form>

        <p className="auth-dialog__switch">
          {content.switchPrompt}{' '}
          <button type="button" onClick={onSwitchMode}>
            {content.switchAction}
          </button>
        </p>
      </section>
    </div>,
    document.body,
  );
}

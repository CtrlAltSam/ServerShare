import type { FormEvent, ReactNode } from "react";

interface AuthCardProps {
  title: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  submitLabel: string;
  submitting?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}

function AuthCard({
  title,
  onSubmit,
  submitLabel,
  submitting = false,
  children,
  footer,
}: AuthCardProps) {
  return (
    <div className="auth-card">
      <h1>{title}</h1>
      <form onSubmit={onSubmit}>
        {children}
        <button type="submit" disabled={submitting}>
          {submitting ? "Please wait..." : submitLabel}
        </button>
      </form>
      {footer && <div className="auth-card-footer">{footer}</div>}
    </div>
  );
}

export default AuthCard;

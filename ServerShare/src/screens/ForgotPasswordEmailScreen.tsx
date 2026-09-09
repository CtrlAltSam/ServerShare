import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

interface ForgotPasswordEmailScreenProps {
  onCodeSent: (email: string) => void;
  onNavigateToLogin: () => void;
}

function ForgotPasswordEmailScreen({
  onCodeSent,
  onNavigateToLogin,
}: ForgotPasswordEmailScreenProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.requestPasswordReset(email);
      onCodeSent(email);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to send a reset code.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Forgot Password"
      onSubmit={handleSubmit}
      submitLabel="Send Code"
      submitting={submitting}
      footer={
        <button type="button" className="link-button" onClick={onNavigateToLogin}>
          Back to log in
        </button>
      }
    >
      <FormField
        id="forgot-password-email"
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        autoComplete="email"
      />
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default ForgotPasswordEmailScreen;

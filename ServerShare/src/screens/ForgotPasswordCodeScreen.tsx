import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

interface ForgotPasswordCodeScreenProps {
  email: string;
  onCodeVerified: (code: string) => void;
}

function ForgotPasswordCodeScreen({
  email,
  onCodeVerified,
}: ForgotPasswordCodeScreenProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.verifyPasswordResetCode(email, code);
      onCodeVerified(code);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to verify code.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Enter Reset Code"
      onSubmit={handleSubmit}
      submitLabel="Verify Code"
      submitting={submitting}
    >
      <p>Enter the code sent to {email}.</p>
      <FormField
        id="reset-code"
        label="Reset Code"
        value={code}
        onChange={setCode}
        autoComplete="one-time-code"
      />
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default ForgotPasswordCodeScreen;

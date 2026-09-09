import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

interface VerifyEmailScreenProps {
  email: string;
  onVerified: () => void;
}

function VerifyEmailScreen({ email, onVerified }: VerifyEmailScreenProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.verifyEmail(email, code);
      onVerified();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to verify code.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Verify Your Email"
      onSubmit={handleSubmit}
      submitLabel="Verify"
      submitting={submitting}
    >
      <p>Enter the verification code sent to {email}.</p>
      <FormField
        id="verify-email-code"
        label="Verification Code"
        value={code}
        onChange={setCode}
        autoComplete="one-time-code"
      />
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default VerifyEmailScreen;

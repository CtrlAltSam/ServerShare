import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

interface ResetPasswordScreenProps {
  email: string;
  code: string;
  onPasswordReset: () => void;
}

function ResetPasswordScreen({
  email,
  code,
  onPasswordReset,
}: ResetPasswordScreenProps) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await authApi.confirmPasswordReset(email, code, newPassword);
      onPasswordReset();
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to reset password.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Set a New Password"
      onSubmit={handleSubmit}
      submitLabel="Update Password"
      submitting={submitting}
    >
      <FormField
        id="reset-new-password"
        label="New Password"
        type="password"
        value={newPassword}
        onChange={setNewPassword}
        autoComplete="new-password"
      />
      <FormField
        id="reset-confirm-password"
        label="Confirm New Password"
        type="password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        autoComplete="new-password"
      />
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default ResetPasswordScreen;

import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import InfoMessage from "../components/InfoMessage";
import FormField from "../components/FormField";
import type { AuthUser } from "../types";

interface LoginScreenProps {
  infoMessage: string | null;
  onLoggedIn: (user: AuthUser) => void;
  onNavigateToSignup: () => void;
  onNavigateToForgotPassword: () => void;
}

function LoginScreen({
  infoMessage,
  onLoggedIn,
  onNavigateToSignup,
  onNavigateToForgotPassword,
}: LoginScreenProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await authApi.login(username, password);
      onLoggedIn(user);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to log in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Log In"
      onSubmit={handleSubmit}
      submitLabel="Log In"
      submitting={submitting}
      footer={
        <>
          <button type="button" className="link-button" onClick={onNavigateToSignup}>
            Need an account? Sign up
          </button>
        </>
      }
    >
      <InfoMessage message={infoMessage} />
      <FormField
        id="login-username"
        label="Username"
        value={username}
        onChange={setUsername}
        autoComplete="username"
      />
      <FormField
        id="login-password"
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        autoComplete="current-password"
      />
      <button
        type="button"
        className="link-button forgot-password-link"
        onClick={onNavigateToForgotPassword}
      >
        Forgot password?
      </button>
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default LoginScreen;

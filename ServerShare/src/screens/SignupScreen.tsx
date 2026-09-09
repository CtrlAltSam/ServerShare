import { useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/client";
import * as authApi from "../api/auth";
import AuthCard from "../components/AuthCard";
import ErrorMessage from "../components/ErrorMessage";
import FormField from "../components/FormField";

interface SignupScreenProps {
  onSignedUp: (email: string) => void;
  onNavigateToLogin: () => void;
}

function SignupScreen({ onSignedUp, onNavigateToLogin }: SignupScreenProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await authApi.register(username, email, password);
      onSignedUp(email);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to sign up.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Sign Up"
      onSubmit={handleSubmit}
      submitLabel="Sign Up"
      submitting={submitting}
      footer={
        <button type="button" className="link-button" onClick={onNavigateToLogin}>
          Already have an account? Log in
        </button>
      }
    >
      <FormField
        id="signup-username"
        label="Username"
        value={username}
        onChange={setUsername}
        autoComplete="username"
      />
      <FormField
        id="signup-email"
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        autoComplete="email"
      />
      <FormField
        id="signup-password"
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
      />
      <ErrorMessage message={error} />
    </AuthCard>
  );
}

export default SignupScreen;

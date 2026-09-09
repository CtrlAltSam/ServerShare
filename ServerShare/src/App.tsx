import { useState } from "react";
import "./App.css";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import VerifyEmailScreen from "./screens/VerifyEmailScreen";
import ForgotPasswordEmailScreen from "./screens/ForgotPasswordEmailScreen";
import ForgotPasswordCodeScreen from "./screens/ForgotPasswordCodeScreen";
import ResetPasswordScreen from "./screens/ResetPasswordScreen";
import LoggedInScreen from "./screens/LoggedInScreen";
import type { AuthUser, View } from "./types";

function App() {
  const [view, setView] = useState<View>("login");
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [pendingEmail, setPendingEmail] = useState("");
  const [pendingResetCode, setPendingResetCode] = useState("");

  function goToLogin(message: string | null = null) {
    setInfoMessage(message);
    setView("login");
  }

  switch (view) {
    case "login":
      return (
        <LoginScreen
          infoMessage={infoMessage}
          onLoggedIn={(user) => {
            setCurrentUser(user);
            setInfoMessage(null);
            setView("logged-in");
          }}
          onNavigateToSignup={() => {
            setInfoMessage(null);
            setView("signup");
          }}
          onNavigateToForgotPassword={() => {
            setInfoMessage(null);
            setView("forgot-password-email");
          }}
        />
      );

    case "signup":
      return (
        <SignupScreen
          onSignedUp={(email) => {
            setPendingEmail(email);
            setView("verify-email");
          }}
          onNavigateToLogin={() => goToLogin()}
        />
      );

    case "verify-email":
      return (
        <VerifyEmailScreen
          email={pendingEmail}
          onVerified={() =>
            goToLogin("Account verified! You can now log in.")
          }
        />
      );

    case "forgot-password-email":
      return (
        <ForgotPasswordEmailScreen
          onCodeSent={(email) => {
            setPendingEmail(email);
            setView("forgot-password-code");
          }}
          onNavigateToLogin={() => goToLogin()}
        />
      );

    case "forgot-password-code":
      return (
        <ForgotPasswordCodeScreen
          email={pendingEmail}
          onCodeVerified={(code) => {
            setPendingResetCode(code);
            setView("reset-password");
          }}
        />
      );

    case "reset-password":
      return (
        <ResetPasswordScreen
          email={pendingEmail}
          code={pendingResetCode}
          onPasswordReset={() =>
            goToLogin("Password updated. Please log in.")
          }
        />
      );

    case "logged-in":
      if (!currentUser) {
        return null;
      }
      return (
        <LoggedInScreen
          user={currentUser}
          onLogout={() => {
            setCurrentUser(null);
            goToLogin();
          }}
        />
      );
  }
}

export default App;


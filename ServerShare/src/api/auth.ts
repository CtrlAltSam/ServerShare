import { apiPost } from "./client";

export interface AuthUser {
  username: string;
  email: string;
}

export function register(username: string, email: string, password: string) {
  return apiPost<{ message: string }>("/api/register/", {
    username,
    email,
    password,
  });
}

export function verifyEmail(email: string, code: string) {
  return apiPost<{ message: string }>("/api/verify-email/", { email, code });
}

export function login(username: string, password: string) {
  return apiPost<AuthUser>("/api/login/", { username, password });
}

export function requestPasswordReset(email: string) {
  return apiPost<{ message: string }>("/api/password-reset/request/", {
    email,
  });
}

export function verifyPasswordResetCode(email: string, code: string) {
  return apiPost<{ message: string }>("/api/password-reset/verify-code/", {
    email,
    code,
  });
}

export function confirmPasswordReset(
  email: string,
  code: string,
  newPassword: string,
) {
  return apiPost<{ message: string }>("/api/password-reset/confirm/", {
    email,
    code,
    new_password: newPassword,
  });
}

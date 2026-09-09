export type View =
  | "login"
  | "signup"
  | "verify-email"
  | "forgot-password-email"
  | "forgot-password-code"
  | "reset-password"
  | "logged-in";

export interface AuthUser {
  username: string;
  email: string;
}

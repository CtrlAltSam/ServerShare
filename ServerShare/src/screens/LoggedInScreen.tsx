import type { AuthUser } from "../types";

interface LoggedInScreenProps {
  user: AuthUser;
  onLogout: () => void;
}

function LoggedInScreen({ user, onLogout }: LoggedInScreenProps) {
  return (
    <div className="logged-in-screen">
      <p>
        You're logged in as <strong>{user.username}</strong> ({user.email})
      </p>
      <button type="button" onClick={onLogout}>
        Log Out
      </button>
    </div>
  );
}

export default LoggedInScreen;

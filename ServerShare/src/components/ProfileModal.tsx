import { useState } from "react";
import type { FormEvent } from "react";
import type { AuthUser } from "../types";

interface ProfileModalProps {
  user: AuthUser;
  onClose: () => void;
  onSave: (displayName: string, imageUrl: string) => void;
}

function ProfileModal({ user, onClose, onSave }: ProfileModalProps) {
  const [displayName, setDisplayName] = useState(user.username);
  const [imageUrl, setImageUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(displayName.trim() || user.username, imageUrl.trim());
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">Account</span>
            <h2 id="profile-title">Your profile</h2>
          </div>
          <button className="icon-button" type="button" aria-label="Close profile" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="modal-field">Display name<input value={displayName} onChange={(event) => setDisplayName(event.target.value)} /></label>
          <label className="modal-field">Profile image URL<input type="url" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} placeholder="https://..." /></label>
          <p className="modal-note">Your profile image is optional. A two-letter avatar is used by default.</p>
          <div className="modal-actions"><button className="button-muted" type="button" onClick={onClose}>Cancel</button><button type="submit">Save profile</button></div>
        </form>
      </section>
    </div>
  );
}

export default ProfileModal;

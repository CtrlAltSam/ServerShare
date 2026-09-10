import { useState } from "react";
import type { AuthUser } from "../types";
import ServerRail, { type JoinedServer } from "../components/ServerRail";
import NewsFeed from "../components/NewsFeed";
import ProfileModal from "../components/ProfileModal";
import "../workspace.css";

interface LoggedInScreenProps {
  user: AuthUser;
  onLogout: () => void;
}

function LoggedInScreen({ user, onLogout }: LoggedInScreenProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [displayUser, setDisplayUser] = useState(user);
  const [addServerOpen, setAddServerOpen] = useState(false);
  const servers: JoinedServer[] = [
    { id: 1, name: "Northstar" },
    { id: 2, name: "Build Lab" },
    { id: 3, name: "Moonbase", imageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=120&q=80" },
    { id: 4, name: "Cedar House" },
    { id: 5, name: "Atlas" },
    { id: 6, name: "Signal" },
    { id: 7, name: "Workshop" },
    { id: 8, name: "Orchard" },
    { id: 9, name: "Bluebird" },
    { id: 10, name: "Foundry" },
    { id: 11, name: "Waypoint" },
    { id: 12, name: "Studio 9" },
    { id: 13, name: "Lighthouse" },
    { id: 14, name: "Canopy" },
    { id: 15, name: "Terminal" },
    { id: 16, name: "Riverbed" },
    { id: 17, name: "Beacon" },
    { id: 18, name: "Common Room" },
  ];

  return (
    <div className="workspace-shell">
      <ServerRail user={displayUser} servers={servers} onAddServer={() => setAddServerOpen(true)} onProfile={() => setProfileOpen(true)} />
      <NewsFeed />
      <button className="workspace-logout" type="button" onClick={onLogout}>Log out</button>
      {profileOpen && <ProfileModal user={displayUser} onClose={() => setProfileOpen(false)} onSave={(displayName) => { setDisplayUser({ ...displayUser, username: displayName }); setProfileOpen(false); }} />}
      {addServerOpen && <div className="modal-backdrop" role="presentation" onMouseDown={() => setAddServerOpen(false)}><section className="profile-modal add-server-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}><span className="eyebrow">New space</span><h2>Create a server</h2><p>Server creation is coming next. The add-server control is connected and ready.</p><button type="button" onClick={() => setAddServerOpen(false)}>Got it</button></section></div>}
    </div>
  );
}

export default LoggedInScreen;

import { useState } from "react";
import type { AuthUser } from "../types";

export interface JoinedServer { id: number; name: string; imageUrl?: string; }

interface ServerRailProps {
  user: AuthUser;
  servers: JoinedServer[];
  onAddServer: () => void;
  onProfile: () => void;
}

function initials(name: string) { return name.slice(0, 2).toUpperCase(); }

function ServerRail({ user, servers, onAddServer, onProfile }: ServerRailProps) {
  const [orderedServers, setOrderedServers] = useState(servers);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragPreview, setDragPreview] = useState<{ server: JoinedServer; x: number; y: number } | null>(null);

  function moveServer(targetId: number) {
    if (draggedId === null || draggedId === targetId) return;
    const next = [...orderedServers];
    const from = next.findIndex((server) => server.id === draggedId);
    const to = next.findIndex((server) => server.id === targetId);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setOrderedServers(next);
  }

  return (
    <aside className="server-rail">
      <div className="server-list" aria-label="Joined servers">
        <button className="server-bubble add-server" type="button" draggable={false} aria-label="Add server" onClick={onAddServer}>+</button>
        <div className="rail-divider" />
        {orderedServers.map((server) => (
          <button key={server.id} className={`server-bubble${draggedId === server.id ? " is-dragging" : ""}`} type="button" data-server-id={server.id} onPointerDown={(event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); setDraggedId(server.id); setDragPreview({ server, x: event.clientX, y: event.clientY }); }} onPointerMove={(event) => { if (draggedId === null) return; event.preventDefault(); setDragPreview((preview) => preview ? { ...preview, x: event.clientX, y: event.clientY } : preview); const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>("[data-server-id]"); const targetId = Number(target?.dataset.serverId); if (targetId) moveServer(targetId); }} onPointerUp={(event) => { event.currentTarget.releasePointerCapture(event.pointerId); setDraggedId(null); setDragPreview(null); }} onPointerCancel={() => { setDraggedId(null); setDragPreview(null); }} aria-label={`Drag ${server.name} vertically to reorder`}>
            {server.imageUrl ? <img src={server.imageUrl} alt="" /> : <span>{initials(server.name)}</span>}
          </button>
        ))}
      </div>
      <button className="profile-bubble" type="button" aria-label="Open profile" onClick={onProfile}>{user.username.slice(0, 2).toUpperCase()}</button>
      {dragPreview && <div className="drag-preview" style={{ left: dragPreview.x, top: dragPreview.y }} aria-hidden="true">{dragPreview.server.imageUrl ? <img src={dragPreview.server.imageUrl} alt="" /> : <span>{initials(dragPreview.server.name)}</span>}</div>}
    </aside>
  );
}

export default ServerRail;

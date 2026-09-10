import { useEffect, useState } from "react";
import { getAnnouncements, type Announcement } from "../api/announcements";

function NewsFeed() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getAnnouncements().then((response) => setItems(response.announcements)).catch(() => setError(true)).finally(() => setLoading(false));
  }, []);

  return <main className="news-feed"><div className="news-header"><span className="eyebrow">ServerShare bulletin</span><h1>Latest news</h1><p>Updates, releases, and notes from the team.</p></div><div className="announcement-list">{loading && <p className="feed-state">Loading announcements...</p>}{error && <p className="feed-state">News is temporarily unavailable.</p>}{!loading && !error && items.length === 0 && <p className="feed-state">No announcements yet.</p>}{items.map((item) => <article className="announcement" key={item.id}><time>{new Date(item.published_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</time><h2>{item.title}</h2><p>{item.body}</p></article>)}</div></main>;
}

export default NewsFeed;

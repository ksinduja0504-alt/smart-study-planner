import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchSessions, updateSession, deleteSession } from "../api.js";
import { dateOnly, todayString, getReminderState } from "../utils.js";
import SessionCard from "../components/SessionCard.jsx";
import ProgressSummary from "../components/ProgressSummary.jsx";

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(new Date());

  // Load the user's sessions once
  useEffect(() => {
    const load = async () => {
      try {
        setSessions(await fetchSessions());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Re-check reminders every 30 seconds so Due Now / Overdue labels update
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const handleToggle = async (session) => {
    const status = session.status === "Completed" ? "Pending" : "Completed";
    try {
      const updated = await updateSession(session._id, { status });
      setSessions((prev) => prev.map((s) => (s._id === updated._id ? updated : s)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (session) => {
    if (!window.confirm(`Delete "${session.subject} - ${session.topic}"?`)) return;
    try {
      await deleteSession(session._id);
      setSessions((prev) => prev.filter((s) => s._id !== session._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const today = todayString(now);
  const todays = sessions.filter((s) => dateOnly(s.studyDate) === today);
  const earlierOverdue = sessions.filter(
    (s) => dateOnly(s.studyDate) < today && getReminderState(s, now) === "Overdue"
  );

  if (loading) return <p>Loading your sessions...</p>;

  return (
    <>
      <div className="page-head">
        <h1>Today's Study Plan</h1>
        <Link className="btn" to="/sessions/new">
          + Add Session
        </Link>
      </div>

      {error && <p className="alert">{error}</p>}

      <ProgressSummary sessions={todays} />

      <h2>Today</h2>
      {todays.length === 0 ? (
        <p className="empty">No sessions planned for today. Add one to get started.</p>
      ) : (
        todays.map((s) => (
          <SessionCard key={s._id} session={s} now={now} onToggle={handleToggle} onDelete={handleDelete} />
        ))
      )}

      {earlierOverdue.length > 0 && (
        <>
          <h2>Overdue from earlier days</h2>
          {earlierOverdue.map((s) => (
            <SessionCard key={s._id} session={s} now={now} showDate onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </>
      )}
    </>
  );
}

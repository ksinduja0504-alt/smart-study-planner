import { Link } from "react-router-dom";
import { formatDate, formatTime, getReminderState } from "../utils.js";

// Props: session, now, onToggle(session), onDelete(session), showDate
export default function SessionCard({ session, now, onToggle, onDelete, showDate }) {
  const state = getReminderState(session, now);
  const completed = session.status === "Completed";

  const badgeClass =
    state === "Due Now" ? "badge due" : state === "Overdue" ? "badge overdue" : null;

  return (
    <article className={`card session ${state === "Due Now" ? "is-due" : ""} ${state === "Overdue" ? "is-overdue" : ""} ${completed ? "is-done" : ""}`}>
      <div className="session-main">
        <h3>
          {session.subject}
          {badgeClass && <span className={badgeClass}>{state}</span>}
          {completed && <span className="badge done">Completed</span>}
        </h3>
        <p className="topic">{session.topic}</p>
        <p className="meta">
          {showDate && <>{formatDate(session.studyDate)} · </>}
          Reminder {formatTime(session.reminderTime)} · {session.duration} min
        </p>
      </div>
      <div className="session-actions">
        <button className="btn" onClick={() => onToggle(session)}>
          {completed ? "Mark Pending" : "Mark Completed"}
        </button>
        <Link className="btn btn-light" to={`/sessions/${session._id}/edit`}>
          Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDelete(session)}>
          Delete
        </button>
      </div>
    </article>
  );
}

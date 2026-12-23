// Props: sessions = today's sessions
export default function ProgressSummary({ sessions }) {
  const total = sessions.length;
  const done = sessions.filter((s) => s.status === "Completed");
  const minutesDone = done.reduce((sum, s) => sum + s.duration, 0);
  const percent = total === 0 ? 0 : Math.round((done.length / total) * 100);

  return (
    <section className="card progress">
      <h2>Today's Progress</h2>
      <div className="stats">
        <div>
          <strong>
            {done.length} / {total}
          </strong>
          <span>Sessions completed</span>
        </div>
        <div>
          <strong>{minutesDone}</strong>
          <span>Minutes completed</span>
        </div>
        <div>
          <strong>{percent}%</strong>
          <span>Done</span>
        </div>
      </div>
      <div
        className="bar"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="bar-fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}

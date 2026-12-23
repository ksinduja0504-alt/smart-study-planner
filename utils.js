// Window (minutes) after the reminder time during which a session is "Due Now".
// After this window, a still-pending session becomes "Overdue".
export const DUE_WINDOW_MINUTES = 30;

const pad = (n) => String(n).padStart(2, "0");

// Today's date in the user's local time as YYYY-MM-DD
export const todayString = (now = new Date()) =>
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

// Backend stores the date at midnight UTC, so the first 10 chars are the chosen day
export const dateOnly = (isoDate) => String(isoDate).slice(0, 10);

export const formatDate = (isoDate) => {
  const [y, m, d] = dateOnly(isoDate).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${pad(m)} ${suffix}`;
};

// Returns "Completed" | "Due Now" | "Overdue" | "Upcoming"
export function getReminderState(session, now = new Date()) {
  if (session.status === "Completed") return "Completed";

  const day = dateOnly(session.studyDate);
  const today = todayString(now);

  if (day < today) return "Overdue";
  if (day > today) return "Upcoming";

  const [h, m] = session.reminderTime.split(":").map(Number);
  const reminderMinutes = h * 60 + m;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  if (nowMinutes < reminderMinutes) return "Upcoming";
  if (nowMinutes <= reminderMinutes + DUE_WINDOW_MINUTES) return "Due Now";
  return "Overdue";
}

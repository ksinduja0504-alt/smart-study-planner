import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { createSession, fetchSession, updateSession } from "../api.js";
import { dateOnly, todayString } from "../utils.js";

const emptyForm = {
  subject: "",
  topic: "",
  studyDate: todayString(),
  duration: "",
  reminderTime: "",
};

// Used for both Add (/sessions/new) and Edit (/sessions/:id/edit)
export default function SessionFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  // In edit mode, load the existing session into the form
  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const s = await fetchSession(id);
        setForm({
          subject: s.subject,
          topic: s.topic,
          studyDate: dateOnly(s.studyDate),
          duration: String(s.duration),
          reminderTime: s.reminderTime,
        });
      } catch (err) {
        setServerError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.topic.trim()) e.topic = "Topic is required";
    if (!form.studyDate) e.studyDate = "Study date is required";
    if (!form.duration || Number(form.duration) <= 0) e.duration = "Duration must be greater than 0";
    if (!form.reminderTime) e.reminderTime = "Reminder time is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    const payload = {
      subject: form.subject.trim(),
      topic: form.topic.trim(),
      studyDate: form.studyDate,
      duration: Number(form.duration),
      reminderTime: form.reminderTime,
    };

    setSaving(true);
    try {
      if (isEdit) await updateSession(id, payload);
      else await createSession(payload);
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1>{isEdit ? "Edit Session" : "Add Session"}</h1>
      {serverError && <p className="alert">{serverError}</p>}

      <label>
        Subject
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="e.g. Mathematics" />
        {errors.subject && <small className="error">{errors.subject}</small>}
      </label>
      <label>
        Topic
        <input name="topic" value={form.topic} onChange={handleChange} placeholder="e.g. Percentages" />
        {errors.topic && <small className="error">{errors.topic}</small>}
      </label>
      <label>
        Study date
        <input name="studyDate" type="date" value={form.studyDate} onChange={handleChange} />
        {errors.studyDate && <small className="error">{errors.studyDate}</small>}
      </label>
      <label>
        Duration (minutes)
        <input name="duration" type="number" min="1" value={form.duration} onChange={handleChange} />
        {errors.duration && <small className="error">{errors.duration}</small>}
      </label>
      <label>
        Reminder time
        <input name="reminderTime" type="time" value={form.reminderTime} onChange={handleChange} />
        {errors.reminderTime && <small className="error">{errors.reminderTime}</small>}
      </label>

      <div className="row">
        <button className="btn" disabled={saving}>
          {saving ? "Saving..." : isEdit ? "Update Session" : "Save Session"}
        </button>
        <Link className="btn btn-light" to="/dashboard">
          Cancel
        </Link>
      </div>
    </form>
  );
}

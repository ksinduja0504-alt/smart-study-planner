import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, saveAuth } from "../api.js";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setLoading(true);
    try {
      const data = await loginUser({ email: form.email.trim(), password: form.password });
      saveAuth(data);
      navigate("/dashboard");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1>Login</h1>
      {serverError && <p className="alert">{serverError}</p>}

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
        {errors.password && <small className="error">{errors.password}</small>}
      </label>

      <button className="btn" disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
      <p className="switch">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </form>
  );
}

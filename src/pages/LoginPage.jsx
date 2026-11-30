import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/blog" replace />;

  function handleSubmit(event) {
    event.preventDefault();
    if (login(username, password)) {
      navigate("/blog");
    } else {
      setError("Please enter a username and password.");
    }
  }

  return (
    <section className="login-panel">
      <h2>Login</h2>
      <p>For this school project, you can use any username and password.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input id="username" value={username} onChange={e => setUsername(e.target.value)} required />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
        {error && <p>{error}</p>}
      </form>
    </section>
  );
}

export default LoginPage;

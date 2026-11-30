import { Link } from "react-router-dom";
import { useTheme } from "../../ThemeContext";
import { useAuth } from "../../AuthContext";
import "./Navbar.css";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/blog">Blog Posts</Link>
      <Link to="/contact">Contact</Link>
      {user ? (
        <><span>Hi, {user.username}</span><button onClick={logout}>Logout</button></>
      ) : <Link to="/login">Login</Link>}
      <button onClick={toggleTheme}>Switch to {theme === "light" ? "Dark" : "Light"} Mode</button>
    </nav>
  );
}
export default Navbar;

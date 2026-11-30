import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

function HomePage() {
  const { user } = useAuth();
  return (
    <section className="welcome">
      <h2>Welcome to Code & Coffee!</h2>
      <p>Hi, I'm Chase. This is my React blog for class.</p>
      <p>I share some posts about learning coding, websites, and React.</p>
      <div className="welcome-links">
        <Link className="action-link" to="/blog">Explore Blog</Link>
        {!user && <Link className="action-link" to="/login">Login</Link>}
      </div>
    </section>
  );
}

export default HomePage;

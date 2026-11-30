import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";
import { AuthProvider, useAuth } from "./AuthContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

function ProtectedBlog() {
  const { user } = useAuth();
  return user ? <BlogPostsPage /> : <Navigate to="/login" replace />;
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
      <BrowserRouter>
        <div className="app">
          <Header title="Code & Coffee" />
          <main className="main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/blog" element={<ProtectedBlog />} />
              <Route path="/posts/:id" element={<IndividualPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<p>Page not found. Go back to Home.</p>} />
            </Routes>
          </main>
          <Footer owner="Chase Ratliff" />
        </div>
      </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
export default App;

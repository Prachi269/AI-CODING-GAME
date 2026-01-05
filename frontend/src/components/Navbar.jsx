import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
         <img src={logo} alt="AI Coding Game Logo" className="navbar-logo" />
        <h1 className="logo-text">AI Coding Game</h1>
        
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <Link to="/">Home</Link>

        {isLoggedIn && (
          <>
            <Link to="/problems">Problems</Link>
            <Link to="/daily-quests">Daily Quests</Link>
            <Link to="/potd" className="nav-highlight">Problem of the Day 🔥</Link>
            <Link to="/games">Games</Link>
            <Link to="/ai-hints">AI Hints</Link>
            <Link to="/rewards">Rewards</Link>
            <Link to="/leaderboard">Leaderboard</Link>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}

        {!isLoggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

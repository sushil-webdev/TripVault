import { FaSuitcaseRolling, FaSignOutAlt } from "react-icons/fa";
import "../styles/Navbar.css";

function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
  <nav className="navbar">

    <div className="navbar-logo">
      <FaSuitcaseRolling className="logo-icon" />
      <div>
        <h2>TripVault</h2>
        <span>Travel Planner</span>
      </div>
    </div>

    <div className="navbar-right">

      <button className="notification-btn">
        🔔
      </button>

      <div className="user-box">
        <div className="avatar">
          S
        </div>

        <div className="user-info">
          <h4>Sushil</h4>
          <p>Traveler</p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="logout-btn"
      >
        <FaSignOutAlt />
        Logout
      </button>

    </div>

  </nav>
);
}

export default Navbar;
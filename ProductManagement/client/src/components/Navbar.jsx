import { Bell, Search } from "lucide-react";

function Navbar({ title }) {
  return (
    <header className="navbar">
      <div>
        <h1>{title}</h1>
        <p>Manage your inventory efficiently</p>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search products..." />
        </div>

        <button className="notification-button">
          <Bell size={20} />
        </button>

        <div className="profile">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
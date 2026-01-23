import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">📚 Book Inventory</h2>

      <ul className="nav-links">
        <li>
          <Link to="/" className="nav-link">Home</Link>
        </li>

        <li 
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <span className="nav-link">
            Books ▾
          </span>

          {open && (
            <div className="dropdown-menu">
              <Link to="/add">➕ Add Book</Link>
              <Link to="/list">📖 View Books</Link>
              <Link to="/about">ℹ About</Link>
            </div>
          )}
        </li>
      </ul>
    </nav>
  );
}

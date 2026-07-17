import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <span className="logo-box">📦</span>
        <h2>
          Udr<span>Crafts</span>
        </h2>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link className="register-btn" to="/register">
            Register
          </Link>
        </li>

        <li>
          <Link className="partner-btn" to="/register">
            Become a Partner
          </Link>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;
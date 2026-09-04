/** @format */
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav>
      <h3>Logo</h3>
      <ul>
        <li>
          <Link to='/dashboard'>Dashboard</Link>
          <Link to='/login'>Login</Link>
          <Link to='/livres'>Livres</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;

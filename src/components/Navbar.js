
import { Link } from "react-router-dom";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function Navbar() {
  const { favourites } = useContext(StudentContext);

  return (
    <nav className="navbar">
      <h2>Student Portal</h2>

      <div>
        <Link to="/">Student List</Link>

        <Link to="/favourites">
          Favourite Students ({favourites.length})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

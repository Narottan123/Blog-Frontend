import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { Link } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between">
      <div>
        <Link to="/dashboard" className="navbar-brand me-3">
          BlogApp
        </Link>
        <Link to="/create" className="btn btn-outline-light btn-sm">
          Create Post
        </Link>
      </div>

      <button
        className="btn btn-outline-light"
        onClick={() => dispatch(logout())}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;

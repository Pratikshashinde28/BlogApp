import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
        BlogApp
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
        {isLoggedIn ? (
          <>
              <Link to="/" className="hover:text-indigo-600">
                Blogs
              </Link>

              <Link to="/create" className="hover:text-indigo-600">
                Create
              </Link>

              <Link to="/profile" className="hover:text-indigo-600">
                {user?.name || "Profile"}
              </Link>

            <button
              onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
              <Link to="/login" className="hover:text-indigo-600">
              Login
              </Link>

              <Link
                to="/register"
                className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700"
              >
              Register
              </Link>
          </>
        )}
      </div>
      </div>
    </nav>
  );
}

export default Navbar;

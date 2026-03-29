import { Link, useNavigate } from "react-router-dom";

function Navbar(){

  const navigate = useNavigate();

  // get user from session/localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return(

    <nav className="navbar navbar-expand-lg navbar-custom w-100 px-4 ">

      {/* Left - Logo */}
      {/* LOGO PLACEHOLDER */}
      <Link className="logo text-decoration-none fw-bold" to="/">
            <img 
              src="/public/image.webp" 
              alt="logo"
              height="35"
              style={{marginRight:"10px"}}
            />
            ExcelR Blog
        </Link>

      {/* Right side */}
      <div className="ms-auto">

        {user ? (
          <>
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => navigate("/create")}
            >
              + New
            </button>

            <button
              className="btn btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-light me-2" to="/register">
              Create account
            </Link>

            <Link className="btn btn-primary" to="/login">
              Existing user? Login
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
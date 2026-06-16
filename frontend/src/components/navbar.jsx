import { NavLink } from "react-router-dom";
import { useContext, useState, useRef } from "react";
import { AuthContext } from "../context/authContext";
import Swal from "sweetalert2";

function Navbar() {

  const { user, logout } = useContext(AuthContext);

  const [open, setOpen] = useState(false)
  const closeTimer = useRef(null);
  const confirmLogout = () => {

    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout"
    }).then((result) => {

      if (result.isConfirmed) {
        logout();

        Swal.fire({
          icon: "success",
          title: "Logged out successfully",
          timer: 1500,
          showConfirmButton: false
        });

      }

    });

  };

  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "#1e293be6" }}>
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <NavLink className="navbar-brand fw-bold text-white ms-3 fs-3" to="/">
          <i className="bi bi-yin-yang"></i> Tekken
        </NavLink>

        {/* SHOW ONLY AFTER LOGIN */}

        <div className="collapse navbar-collapse" id="navbarNav">

          {user && (

            <div className="d-flex align-items-center ms-auto">

              <NavLink className="btn btn-outline-light me-2" to="/dashboard">
                Dashboard
              </NavLink>

              <NavLink className="btn btn-outline-light me-2" to="/tasks">
                Tasks
              </NavLink>

              <NavLink className="btn btn-outline-light me-2" to="/analytics">
                Analytics
              </NavLink>

            </div>

          )}
        </div>

        <div className="ms-auto me-3">

          {!user && (

            <>
              <NavLink className="btn btn-outline-light me-2" to="/register">
                Register
              </NavLink>

              <NavLink className="btn btn-outline-light" to="/login">
                Login
              </NavLink>
            </>

          )}

          {user && (

            <div
              style={{ position: "relative", paddingTop: "5px" }}
              onMouseEnter={() => {
                clearTimeout(closeTimer.current);
                setOpen(true);
              }}

              onMouseLeave={() => {
                closeTimer.current = setTimeout(() => {
                  setOpen(false);
                }, 300);
              }}
            >

              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>

              {open && (

                <div
                  className="card p-3"
                  style={{
                    position: "absolute",
                    background: "#fff4f4",
                    right: "0",
                    top: "100%",
                    marginTop: "5px",
                    width: "120px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid white"
                  }}
                >

                  <p className="fw-bold text-black mb-2">{user.username}</p>


                  <button
                    className="btn btn-danger btn-sm"
                    onClick={confirmLogout}
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
import Navbar from "../components/navbar";
import { Link } from "react-router-dom";

function Home() {

  return (

    <div>

      <Navbar />

     <div
  className="d-flex align-items-center justify-content-center"
  style={{
    height: "100vh" ,
    background: "linear-gradient(135deg, #6f70c1, #22D3EE)"
  }}

      >
       
<div className="text-center text-white">

  <h1 className="display-3 fw-bold mb-4">
    Task Management System
  </h1>

  <p className="lead mb-4">
    Organize your work. Track progress. Achieve more.
  </p>

  <Link
    to="/login"
    className="btn btn-light btn-lg me-3 px-4"
  >
    Get Started
  </Link>

  <Link
    to="/register"
    className="btn btn-dark btn-lg px-4"
  >
    Create Account
  </Link>

</div>

      </div>

    </div>

  );
}

export default Home;
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import { Formik, Form, Field } from "formik";
import { loginUser } from "../services/auth";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { ErrorMessage } from "formik";
import Swal from "sweetalert2";

function Login() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {

    try {

      const res = await loginUser(values);
      localStorage.setItem("token", res.data.access_token);  
      localStorage.setItem("user_id", res.data.id);

      login(res.data);

      Swal.fire({
        icon: "success",
        title: "Login successful"
      });
      navigate("/tasks");





    } catch {

      Swal.fire({
        icon: "error",
        title: "Login failed"
      });

    }

  };
  const loginValidation = Yup.object({

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .required("Password is required")

  });

  return (

    <div>
      <Navbar />

      <div
        className="container-fluid min-vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: "linear-gradient(135deg, #6f70c1, #22D3EE)"
        }}
      >

        <div
          className="row shadow-lg rounded overflow-hidden"
          style={{ width: "750px", minHeight: "520px" }}
        >

          {/* Image Section */}
          <div className="col-md-6 d-none d-md-flex p-0">

            <img
              src="../assets/image111.jpg"
              alt="Login Illustration"
              className="img-fluid w-100 h-100 object-fit-cover"
            />

          </div>

          {/* Form Section */}
          <div className="col-md-6 bg-white p-5 d-flex flex-column justify-content-center">

            <div className="text-center mb-4">
              <h2><i className="bi bi-brilliance"></i></h2>
            </div>

            <h3 className="text-center mb-4">Login</h3>

            <Formik
              initialValues={{
                email: "",
                password: ""
              }}
              validationSchema={loginValidation}
              onSubmit={handleSubmit}
            >

              <Form>

                <Field
                  name="email"
                  className="form-control mb-3"
                  placeholder="Email"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-danger"
                />

                <Field
                  name="password"
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-danger"
                />

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Login
                </button>

              </Form>

            </Formik>

            <p className="text-center mt-3">
              Don't have an account?
              <Link to="/register"> Register</Link>
            </p>

            <p className="text-center mt-2">
              <Link to="/"> Back to Home</Link>
            </p>

          </div>

        </div>

      </div>
    </div>

  );
}

export default Login;
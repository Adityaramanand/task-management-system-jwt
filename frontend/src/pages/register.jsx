import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import { Formik, Form, Field } from "formik";
import { registerUser } from "../services/auth";
import * as Yup from "yup";
import { ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Register() {

  const navigate = useNavigate();
  const handleSubmit = async (values) => {

    console.log("Form Values:", values);

    try {

      const response = await registerUser(values);

      console.log(response.data);

      Swal.fire({
              icon: "success",
              title: "Registration successful"
            });
            navigate("/login");

    } catch (error) {

      console.error(error.response?.data);

       Swal.fire({
              icon: "error",
              title: "Registration failed"
            });

    }

  };
  const registerValidation = Yup.object({

    username: Yup.string()
      .matches(/^[A-Za-z ]+$/, "Only letters allowed")
      .required("Username is required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    password: Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
        "Password must contain 8 characters, uppercase, lowercase, number and special character"
      )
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

        <div className="col-md-4 bg-white p-5 rounded shadow-lg">

          <div className="text-center mb-4">
            <h2><i className="bi bi-brilliance"></i></h2>
          </div>

          <h3 className="text-center mb-4 fs-2">Register</h3>

          <Formik
            initialValues={{
              username: "",
              email: "",
              password: ""
            }}
            validationSchema={registerValidation}
            onSubmit={handleSubmit}
          >

            {() => (

              <Form>

                <Field
                  name="username"
                  className="form-control mb-3"
                  placeholder="Username"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-danger"
                />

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
                  className="btn btn-success w-100"
                >
                  Register
                </button>

              </Form>

            )}

          </Formik>

          <p className="text-center mt-3">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

          <p className="text-center mt-2">
            <Link to="/"> Back to Home</Link>
          </p>

        </div>

      </div>
    </div>

  );
}

export default Register;
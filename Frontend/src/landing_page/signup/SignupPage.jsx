import OpenAccount from "../OpenAccount";
import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import axios from "axios";

function SignupPage() {
  const location = useLocation();
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const params = new URLSearchParams(window.location.search);

  const loginRequired = params.get("message") === "login-required";

  const [formData, setformData] = useState({
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (location.hash === "#signup") {
      document.getElementById("signup")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [location]);

  const handleChange = (event) => {
    setformData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handlesignup = async () => {
    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await axios.post(
        "https://zerodha-fvpr.onrender.com/signup",
        formData,
        {
          withCredentials: true,
        },
      );
      window.location.href = "https://zerodha-dashboard-virid-nine.vercel.app/";
      console.log("response", response);
      setMessageType("success");
      setMessage(response.data.message);
    } catch (err) {
      setMessage(
        err.response?.data?.errMsg || `${err.message} Something went wrong`,
      );
      setMessageType("danger");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlelogin = async () => {
    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await axios.post(
        "https://zerodha-fvpr.onrender.com/login",
        formData,
        {
          withCredentials: true,
        },
      );
      window.location.href = "https://zerodha-dashboard-virid-nine.vercel.app/";
      setMessage(response.data.message);
      setMessageType("success");
      console.log("response", response);
    } catch (err) {
      console.dir(err);
      setMessage(err.response.data.errMsg || "Something went wrong");
      setMessageType("danger");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }

    if (event.target.action.includes("/register")) {
      handlesignup();
    } else {
      handlelogin();
    }
  };

  const handleshowLogin = () => {
    setShowLogin(!showLogin);
  };

  return (
    <div className="container-fluid p-0">
      <div className="container  mt-5 p-5 mb-5" id="signup">
        {loginRequired && (
  <div className="alert alert-warning" role="alert">
    Please log in to access your dashboard.
  </div>
)}
        <div className="row text-center mt-5 mb-5">
          <h1 className="mb-3">Open a free demat and trading account online</h1>
          <p className="text-muted fs-3">
            Start investing brokerage free and join a community of 1.8+ crore
            investors and traders
          </p>
        </div>
        <div className="row mt-5 mb-5">
          <div className="col">
            <img src="media/images/account_open.svg" alt="" />
          </div>

          <div className="col">
            <h3>Signup now</h3>
            <p className="text-muted">Or track your existing application</p>

            <form
              action={showLogin ? "/login" : "/register"}
              className="w-75 needs-validation"
              onSubmit={handleSubmit}
              noValidate
            >
              {showLogin ? (
                <div className="div">
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                      Username
                    </label>
                    <input
                      required
                      onChange={handleChange}
                      value={formData.username}
                      name="username"
                      type="text"
                      className="form-control"
                      id="username"
                      aria-describedby="username"
                    />

                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">
                      Please enter a valid username.
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      required
                      onChange={handleChange}
                      value={formData.password}
                      name="password"
                      type="password"
                      className="form-control"
                      id="password"
                    />

                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">
                      Please enter valid password
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Logging in... " : "Login"}
                  </button>

                  <span className="" style={{ marginLeft: "1rem" }}>
                    Don't have account -{" "}
                    <b
                      style={{ color: "blue", cursor: "pointer" }}
                      className="btn-outline"
                      onClick={handleshowLogin}
                    >
                      Register
                    </b>
                  </span>
                </div>
              ) : (
                <div className="div">
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                      Username
                    </label>
                    <input
                      required
                      onChange={handleChange}
                      value={formData.username}
                      name="username"
                      type="text"
                      className="form-control"
                      id="username"
                      aria-describedby="username"
                    />

                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">
                      Please enter a valid username.
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                      Email address
                    </label>
                    <input
                      required
                      onChange={handleChange}
                      value={formData.email}
                      name="email"
                      type="email"
                      className="form-control"
                      id="email"
                      aria-describedby="emailHelp"
                    />
                    <div id="emailHelp" className="form-text">
                      We'll never share your email with anyone else.
                    </div>

                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">
                      Please Please enter valid email.
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      required
                      onChange={handleChange}
                      value={formData.password}
                      name="password"
                      type="password"
                      className="form-control"
                      id="password"
                    />

                    <div className="valid-feedback">Looks good!</div>
                    <div className="invalid-feedback">
                      Please enter valid password
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Creating account..." : "Sign Up"}
                  </button>

                  <span className="" style={{ marginLeft: "1rem" }}>
                    Alread have an account -{" "}
                    <b
                      style={{ color: "blue", cursor: "pointer" }}
                      className="btn-outline"
                      onClick={handleshowLogin}
                    >
                      Login
                    </b>
                  </span>
                </div>
              )}
              <br />
              {message && (
                <div
                  className={`alert alert-${messageType} alert-dismissible fade show`}
                  role="alert"
                >
                  {message}

                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setMessage("")}
                  ></button>
                </div>
              )}
            </form>
          </div>
        </div>
        <div className="row mt-5 mb-5">
          <h2 className="text-center mb-5 mt-5">
            Investment options with Zerodha demat account{" "}
          </h2>

          <div className="col">
            <div className="row mb-5 mt-5">
              <div className="col-2"></div>
              <div className="col-2">
                <img
                  src="media/images/stocks-acop.svg"
                  alt="stocks-acop image"
                />
              </div>
              <div className="col-1"></div>
              <div className="col-6 ">
                <h3 className="text-muted">Stocks</h3>
                <p className="text-muted">
                  Invest in all exchange-listed securities
                </p>
              </div>
              <div className="col-1"></div>
            </div>

            <div className="row mb-5 mt-5">
              <div className="col-2"></div>
              <div className="col-2">
                <img src="media/images/ipo-acop.svg" alt="stocks-acop image" />
              </div>
              <div className="col-1"></div>
              <div className="col-6 ">
                <h3 className="text-muted">IPO</h3>
                <p className="text-muted">
                  Apply to the latest IPOs instantly via UPI
                </p>
              </div>
              <div className="col-1"></div>
            </div>
          </div>

          <div className="col">
            <div className="row">
              <div className="col">
                <div className="row mb-5 mt-5">
                  <div className="col-2"></div>
                  <div className="col-2">
                    <img
                      src="media/images/mf-acop.svg"
                      alt="stocks-acop image"
                    />
                  </div>
                  <div className="col-1"></div>
                  <div className="col-6 ">
                    <h3 className="text-muted">Mutual funds</h3>
                    <p className="text-muted">
                      Invest in commission-free direct mutual funds
                    </p>
                  </div>
                  <div className="col-1"></div>
                </div>

                <div className="row mb-5 mt-5">
                  <div className="col-2"></div>
                  <div className="col-2">
                    <img
                      src="media/images/fo-acop.svg"
                      alt="stocks-acop image"
                    />
                  </div>
                  <div className="col-1"></div>
                  <div className="col-6 ">
                    <h3 className="text-muted">Futures & options</h3>
                    <p className="text-muted">
                      Hedge and mitigate market risk through simplified F&O
                      trading
                    </p>
                  </div>
                  <div className="col-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="account-open-steps text-center"
        style={{ backgroundColor: "#fafafb" }}
      >
        <div className="container p-5 mb-5 mt-5">
          <h3> Steps to open a demat account with Zerodha</h3>
          <div className="row p-5">
            <div className="col">
              <img src="media/images/steps-acop.svg" alt="steps-acop" />
            </div>
            <div className="col fs-4 text-start d-flex flex-column justify-content-center">
              <p>
                <span className="me-5 border rounded-circle p-2">01 </span>Enter
                the requested details
              </p>
              <hr className="" style={{ marginLeft: "5rem", width: "80%" }} />
              <p>
                <span className="me-5 border rounded-circle p-2">02 </span>
                Complete e-sign & verification
              </p>
              <hr className="" style={{ marginLeft: "5rem", width: "80%" }} />
              <p>
                <span className="me-5 border rounded-circle p-2">03 </span>Start
                investing!
              </p>
            </div>
          </div>
        </div>
      </div>

      <OpenAccount />
    </div>
  );
}

export default SignupPage;

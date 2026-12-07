import { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import axios from "axios";

const Home = () => {
  const [isAuthenticated, setisAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get("https://zerodha-fvpr.onrender.com/auth/status", {
          withCredentials: true,
        });
        setisAuthenticated(response.data.authenticated);
        setUsername(response.data.user.username);
      } catch (err) {
        setisAuthenticated(err.response.data.authenticated);
      } finally {
        setIsChecking(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!isChecking && !isAuthenticated) {
      window.location.replace(
        "https://zerodha-three-indol.vercel.app/signup?message=login-required",
      );
    }
  }, [isChecking, isAuthenticated]);

  if (isChecking || !isAuthenticated) {
    return <h3>Checking authentication...</h3>;
  }

  return (
    <>
      {username && (
        <div
          className={`alert alert-success alert-dismissible fade show w-50 mx-auto`}
          role="alert"
        >
          Welcome back {username}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
          ></button>
        </div>
      )}
      <TopBar username={username}/>
      <Dashboard />
    </>
  );
};

export default Home;

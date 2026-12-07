import {Link } from "react-router";

function OpenAccount() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h2 className="mt-5">Open a Zerodha account</h2>
        <p className="fs-5 mb-5">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>


        <Link to="/signup#signup">
          <button
          className="btn btn-primary fs-4"
          style={{ margin: "auto", width: "20%" }}
        >
          Sign up for free
        </button>
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;

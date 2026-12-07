function Hero() {
  return (
    <div className="container-fluid " style={{ backgroundColor: "#3D89D7" }}>
      <div className="container text-center mt-5 p-5 text-white">
        <div className="row mb-5">
          <div className="col">
            <h4>Support Portal</h4>
          </div>
          <div className="col">
            <h4>Track Tickets</h4>
          </div>
        </div>
        <div
          className="row mt-5 mb-5 text-start"
          style={{ marginLeft: "12.6rem", paddingRight: "5rem" }}
        >
          <div className="col ">
            <h4 className="">
              Search for an answer or browse help topics to create a ticket
            </h4>
            <input
              className="w-100 h-50 rounded border-0 mt-3 mb-3"
              type="text"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected..."
            />
            <div className="">
              <a href="" className="text-white">
                Track account opening{" "}
              </a>
              <a href="" className="text-white">
                Track segment activation{" "}
              </a>
              <a href="" className="text-white">
                Intraday , margins{" "}
              </a>
              <a href="" className="text-white ">
                Kite user manual
              </a>
            </div>
          </div>
          <div className="col ">
            <h4 className="text-start ms-5">Featured</h4>
            <ol className="ms-5 lh-lg">
              <a href="" className="text-white">
                {" "}
                <li>Current Takeovers and Delisting - January 2024</li>{" "}
              </a>
              <a href="" className="text-white">
                {" "}
                <li>Latest Intraday leverages - MIS & CO</li>{" "}
              </a>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;

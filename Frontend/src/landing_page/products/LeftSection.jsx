function LeftSection({ image, heading, text }) {
  return (
    <div className="container">
      <div className="row mt-5 mb-5 ">

        <div className="col">
          <img src={image} alt="" />
        </div>


        <div className="col mt-5">
          <h2>{heading}</h2>
          <p>{text}</p>

          <a href="" className="me-5" style={{ textDecoration: "none" }}>
            Try Demo
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>
          <a href="" className="" style={{ textDecoration: "none" }}>
            Learn More
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>

          <div className="mt-3 ">
            <img className="me-3" src="../media/images/googlePlayBadge.svg" alt="" />
            <img src="../media/images/appstoreBadge.svg" alt="" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default LeftSection;

function RightSection({ image, heading, text }) {
  return (
    <div className="container">
      <div className="row mt-5 mb-5 p-5">

        <div className="col mt-5 d-flex flex-column justify-content-center">
          <h2>{heading}</h2>
          <p >{text}</p>

          <a href="" className="" style={{ textDecoration: "none" }}>
            Learn More
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>

          
        </div>


        <div className="col">
          <img src={image} alt="" />
        </div>

        

      </div>
    </div>
  );
}

export default RightSection;

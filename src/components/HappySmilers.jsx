import smileImg from "../assets/happy-smilers.gif";

export default function HappySmilers() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12 result_heading">
          <h2>Happy Smilers!</h2>
        </div>
      </div>

        <div className="row">
            <div className="col-md-12 result_heading text-center">
                <img src={smileImg} alt="Happy Smilers" className="img-fluid" />
            </div>
        </div>
    </div>
  );
}
import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function Details() {
  const { state } = useLocation();
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const capturePhoto = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 200;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 300, 200);

    const image = canvas.toDataURL("image/png");
    navigate("/photo", { state: image });
  };

  return (
    <div className="container">
      <div className="card" style={{ width: "350px" }}>
        <h2>Employee Details</h2>

        <p>
          <b>Name:</b> {state.name}
        </p>
        <p>
          <b>Role:</b> {state.role}
        </p>
        <p>
          <b>City:</b> {state.city}
        </p>
        <p>
          <b>Salary:</b> {state.salary}
        </p>

        <video
          ref={videoRef}
          autoPlay
          width="300"
          style={{ marginTop: "10px" }}
        />

        <button className="btn btn-primary" onClick={startCamera}>
          Open Camera
        </button>

        <button
          className="btn btn-success"
          style={{ marginTop: "10px" }}
          onClick={capturePhoto}
        >
          Capture Photo
        </button>
      </div>
    </div>
  );
}

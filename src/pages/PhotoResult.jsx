import { useLocation } from "react-router-dom";

export default function PhotoResult() {
  const { state } = useLocation();

  return (
    <div className="container center">
      <h2>Captured Image</h2>
      <img src={state} alt="captured" className="image" />
    </div>
  );
}

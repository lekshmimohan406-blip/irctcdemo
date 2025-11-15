import { useLocation } from "react-router";

export default function ResultPage() {
  const location = useLocation();
  const { result } = location.state || {};

  if (!result || result.length === 0) {
    return <h2>No Trains Found</h2>;
  }

  return (
    <>
      <h2>Available Trains</h2>

      {result.map((t, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            margin: "10px 0",
            padding: "10px",
          }}
        >
          <h3>{t.trainName}</h3>

          <p>
            <strong>From:</strong> {t.district} ({t.station})
          </p>
          <p>
            <strong>To:</strong> {t.to}
          </p>

          <p>
            <strong>Train Time:</strong> {t.time}
          </p>
          <p>
            <strong>Date:</strong> {t.date}
          </p>

          <p>
            <strong>Duration:</strong> {t.duration}
          </p>
          <p>
            <strong>Fare:</strong> ₹{t.fare}
          </p>

          <button>Confirm</button>
        </div>
      ))}
    </>
  );
}

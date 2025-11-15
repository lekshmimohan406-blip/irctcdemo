export default function Confirmation({ train }) {
  const handleConfirm = () => {
    alert(`🎉 Ticket Confirmed!\nTrain: ${train.name}\nTime: ${train.time}`);
  };

  return (
    <div
      style={{ marginTop: "20px", border: "1px solid black", padding: "15px" }}
    >
      <h3>Booking Details</h3>

      <p>
        <b>Train:</b> {train.name}
      </p>
      <p>
        <b>Time:</b> {train.time}
      </p>

      <button onClick={handleConfirm}>Confirm Ticket</button>
    </div>
  );
}

import { useState } from "react";
import Confirmation from "./Confirmation";

export default function TrainList() {
  const trains = [
    { name: "Kerala Express", time: "06:00 AM" },
    { name: "Jan Shatabdi", time: "09:30 AM" },
    { name: "Sabari Express", time: "02:15 PM" },
    { name: "Malabar Express", time: "05:45 PM" },
  ];

  const [selectedTrain, setSelectedTrain] = useState(null);

  return (
    <div>
      <h3>Available Trains</h3>

      {trains.map((train, index) => (
        <div key={index} style={{ margin: "10px 0" }}>
          <b>{train.name}</b> – {train.time}
          <button
            style={{ marginLeft: "15px" }}
            onClick={() => setSelectedTrain(train)}
          >
            Book
          </button>
        </div>
      ))}

      {selectedTrain && <Confirmation train={selectedTrain} />}
    </div>
  );
}

import { useState } from "react";
import TrainList from "./TrainList";

export default function SearchPage() {
  const [showTrains, setShowTrains] = useState(false);

  function handleSearch() {
    setShowTrains(true);
  }

  return (
    <div>
      <h2>Train Search</h2>

      <label>From:</label>
      <select>
        <option>Trivandrum</option>
        <option>Kollam</option>
        <option>Ernakulam</option>
      </select>

      <br />
      <br />

      <label>To:</label>
      <select>
        <option>Kozhikode</option>
        <option>Kannur</option>
        <option>Kasargod</option>
      </select>

      <br />
      <br />

      <label>Date:</label>
      <input type="date" />

      <br />
      <br />

      <button onClick={handleSearch}>Search</button>

      {showTrains && <TrainList />}
    </div>
  );
}

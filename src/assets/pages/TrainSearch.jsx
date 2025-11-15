import { useState } from "react";
import { useNavigate } from "react-router";
import { train } from "../../data/train";

export default function TrainSearch() {
  const [Userfrom, setUserfrom] = useState("");
  const [Userto, setUserto] = useState("");
  const navigate = useNavigate();

  const districts = [
    "Trivandrum",
    "Kollam",
    "Pathanamthitta",
    "Alappuzha",
    "Kottayam",
    "Idukki",
    "Ernakulam",
    "Thrissur",
    "Palakkad",
    "Malappuram",
    "Kozhikode",
    "Wayanad",
    "Kannur",
    "Kasargod",
  ];

  const res = () => {
    if (!Userfrom || !Userto) {
      alert("Please select both From and To");
      return;
    }

    if (Userfrom === Userto) {
      alert("From and To cannot be the same place");
      return;
    }

    const result = train.filter(
      (t) =>
        t.district.toLowerCase() === Userfrom.toLowerCase() &&
        t.to.toLowerCase() === Userto.toLowerCase()
    );

    navigate("/result", { state: { result } });
  };

  return (
    <>
      <h2>Train Search</h2>

      {/* FROM */}
      <select onChange={(e) => setUserfrom(e.target.value)}>
        <option value="">Select From</option>
        {districts.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      {/* TO */}
      <select onChange={(e) => setUserto(e.target.value)}>
        <option value="">Select To</option>
        {districts.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <button onClick={res}>Search</button>
    </>
  );
}

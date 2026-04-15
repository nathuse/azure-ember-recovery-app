import { useState } from "react";

function CheckIn({ day }) {
  const [redness, setRedness] = useState(0);
  const [peeling, setPeeling] = useState(0);
  const [sensitivity, setSensitivity] = useState(0);
  const [note, setNote] = useState("");

  const handleSave = () => {
    const data = {
      day,
      redness,
      peeling,
      sensitivity,
      note,
    };

    console.log("Check-in saved:", data);
    alert("Check-in saved for Day " + day);
  };

  return (
    <div style={{ marginTop: "10px", padding: "10px", background: "#fff" }}>
      <h4>Daily Check-In</h4>

      <label>Redness: {redness}</label>
      <input
        type="range"
        min="0"
        max="10"
        value={redness}
        onChange={(e) => setRedness(e.target.value)}
      />

      <label>Peeling: {peeling}</label>
      <input
        type="range"
        min="0"
        max="10"
        value={peeling}
        onChange={(e) => setPeeling(e.target.value)}
      />

      <label>Sensitivity: {sensitivity}</label>
      <input
        type="range"
        min="0"
        max="10"
        value={sensitivity}
        onChange={(e) => setSensitivity(e.target.value)}
      />

      <textarea
        placeholder="Optional notes..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{ width: "100%", marginTop: "10px" }}
      />

      <button
        onClick={handleSave}
        style={{
          marginTop: "10px",
          background: "black",
          color: "white",
          padding: "8px",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Save Check-In
      </button>
    </div>
  );
}

export default CheckIn;
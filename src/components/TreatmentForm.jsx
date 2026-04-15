import { useState } from "react";

function TreatmentForm({ onStart }) {
    const [treatment, setTreatment] = useState("chemical_peel");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onStart(treatment, date);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Select Treatment</h2>

            <select onChange={(e) => setTreatment(e.target.value)}>
                <option value="chemical_peel">Chemical Peel</option>
            </select>

            <h2>Procedure Date</h2>

            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
            />

            <br /><br />

            <button type="submit">Start Recovery Plan</button>
        </form>
    );
}

export default TreatmentForm;
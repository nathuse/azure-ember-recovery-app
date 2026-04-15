import { useEffect, useState } from "react";
import TreatmentForm from "./components/TreatmentForm";
import RecoveryCalendar from "./components/RecoveryCalendar";

function App() {
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("recovery-plan");
    if (saved) setPlan(JSON.parse(saved));
  }, []);

  const handleStart = (treatment, date) => {
    const newPlan = { treatment, date };
    setPlan(newPlan);
    localStorage.setItem("recovery-plan", JSON.stringify(newPlan));
  };

  const resetPlan = () => {
    localStorage.removeItem("recovery-plan");
    setPlan(null);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.title}>
          Azure & Ember
        </h1>

        <p style={styles.subtitle}>
          Recovery Companion
        </p>

        {!plan ? (
          <TreatmentForm onStart={handleStart} />
        ) : (
          <>
            <div style={styles.topBar}>
              <button style={styles.resetBtn} onClick={resetPlan}>
                Reset Recovery
              </button>
            </div>

            <RecoveryCalendar
              treatment={plan.treatment}
              startDate={plan.date}
            />
          </>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f7f7f7",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial"
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto"
  },
  title: {
    textAlign: "center",
    fontSize: "28px",
    marginBottom: "5px"
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "20px"
  },
  topBar: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "10px"
  },
  resetBtn: {
    background: "#000",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default App;
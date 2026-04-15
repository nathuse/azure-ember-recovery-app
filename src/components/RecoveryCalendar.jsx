import { treatments } from "../data/treatments";
import { products } from "../data/products";
import CheckIn from "./CheckIn";

function RecoveryCalendar({ treatment, startDate }) {
  const protocol = treatments[treatment];

  const baseDate = new Date(startDate);
  const today = new Date();

  const diffDays = Math.floor(
    (today - baseDate) / (1000 * 60 * 60 * 24)
  );

  const isToday = (day) => day === diffDays + 1;

  const progress = Math.min(Math.max(diffDays + 1, 0), 14);

  if (!protocol) return <p>Invalid treatment</p>;

  return (
    <div>

      {/* PROGRESS CARD */}
      <div style={styles.progressCard}>
        <h3 style={{ marginBottom: "10px" }}>Recovery Progress</h3>

        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${(progress / 14) * 100}%`
            }}
          />
        </div>

        <p style={{ marginTop: "8px", color: "#555" }}>
          Day {progress} of 14
        </p>
      </div>

      {/* DAYS */}
      {protocol.map((day, i) => {
        const date = new Date(baseDate);
        date.setDate(baseDate.getDate() + i);

        const active = isToday(day.day);

        return (
          <div
            key={i}
            style={{
              ...styles.card,
              border: active ? "2px solid black" : "1px solid #e5e5e5",
              background: active ? "#fafafa" : "#fff"
            }}
          >

            <div style={styles.header}>
              <h3 style={{ margin: 0 }}>
                Day {day.day}
              </h3>

              {active && (
                <span style={styles.badge}>TODAY</span>
              )}
            </div>

            <p style={styles.date}>
              {date.toDateString()}
            </p>

            <p style={styles.instruction}>
              {day.instruction}
            </p>

            {/* PRODUCTS */}
            {day.products?.length > 0 && (
              <div style={{ marginTop: "10px" }}>
                <h4 style={{ marginBottom: "8px" }}>
                  Recommended Products
                </h4>

                {day.products.map((key, idx) => {
                  const product = products[key];
                  if (!product) return null;

                  return (
                    <div key={idx} style={styles.productCard}>
                      <div>
                        <strong>{product.name}</strong>
                        <div style={{ color: "#666" }}>
                          {product.price}
                        </div>
                      </div>

                      <button style={styles.buyBtn}>
                        Buy
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* CHECK-IN */}
            <CheckIn day={day.day} />
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  progressCard: {
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    border: "1px solid #eee"
  },
  progressBar: {
    height: "8px",
    background: "#eee",
    borderRadius: "10px",
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    background: "#000"
  },
  card: {
    padding: "15px",
    borderRadius: "14px",
    marginBottom: "15px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  badge: {
    background: "#000",
    color: "#fff",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px"
  },
  date: {
    color: "#666",
    marginTop: "5px"
  },
  instruction: {
    marginTop: "10px"
  },
  productCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    border: "1px solid #eee",
    borderRadius: "10px",
    marginBottom: "8px",
    background: "#fff"
  },
  buyBtn: {
    background: "#000",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default RecoveryCalendar;
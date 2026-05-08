import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

interface OrderResponse {
  totalAmount: number;
  discountApplied: number;
  pointsUsed: number;
  earnedPoints: number;
}

const Order: React.FC = () => {
  const [amount, setAmount] = useState<number>(0);
  const [points, setPoints] = useState<number>(0);
  const [result, setResult] = useState<OrderResponse | null>(null);

  const userId = localStorage.getItem("userId");

  const handleOrder = async () => {
    try {
      const res = await api.post("/orders", {
        userId: Number(userId),
        shopId: 1, // static for now (enough for demo)
        totalAmount: amount,
        pointsUsed: points,
      });

      setResult(res.data);
    } catch (err) {
      console.error("Order failed:", err);
      alert("Order failed");
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>🛒 Place Order</h2>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Points to use"
          value={points}
          onChange={(e) => setPoints(Number(e.target.value))}
          style={styles.input}
        />

        <button onClick={handleOrder} style={styles.button}>
          Place Order
        </button>

        {result && (
          <div style={styles.card}>
            <h3>✅ Order Summary</h3>
            <p>💰 Final Amount: {result.totalAmount}</p>
            <p>🎯 Discount: {result.discountApplied}</p>
            <p>⭐ Points Used: {result.pointsUsed}</p>
            <p>🏆 Points Earned: {result.earnedPoints}</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Order;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
  },
  input: {
    display: "block",
    margin: "10px 0",
    padding: "8px",
    width: "200px",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  card: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f1f1f1",
    borderRadius: "8px",
  },
};
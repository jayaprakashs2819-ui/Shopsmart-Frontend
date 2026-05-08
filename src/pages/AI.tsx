import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

interface Recommendation {
  suggestion: string;
}

const AI: React.FC = () => {
  const [data, setData] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("userId");

  const getRecommendations = async () => {
    setLoading(true);

    try {
      const res = await api.post("/ai/recommend", {
        userId: Number(userId),
      });

      setData(res.data);
    } catch (err) {
      console.error("AI error:", err);
      alert("Failed to fetch recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>🤖 AI Recommendations</h2>

        <button onClick={getRecommendations} style={styles.button}>
          Get Suggestions
        </button>

        {loading && <p>Loading...</p>}

        <div style={styles.list}>
          {data.map((item, index) => (
            <div key={index} style={styles.card}>
              <p>💡 {item.suggestion}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AI;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "green",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  list: {
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#f5f5f5",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
  },
};
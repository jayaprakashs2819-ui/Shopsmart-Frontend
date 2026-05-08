import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

interface LoyaltyData {
  points: number;
  tier: string;
}

interface EngagementData {
  message: string;
}

const Dashboard: React.FC = () => {
  const [loyalty, setLoyalty] = useState<LoyaltyData | null>(null);
  const [engagement, setEngagement] = useState<EngagementData | null>(null);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId"); // store this during login

  useEffect(() => {
    const fetchData = async () => {
      try {
        const loyaltyRes = await api.get(`/loyalty/points/${userId}`);
        const engagementRes = await api.get(`/engagement/${userId}`);

        setLoyalty(loyaltyRes.data);
        setEngagement(engagementRes.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  if (loading) return <h3>Loading...</h3>;

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Dashboard</h2>

        <div style={styles.card}>
          <h3>👤 User ID: {userId}</h3>
        </div>

        <div style={styles.card}>
          <h3>💰 Points: {loyalty?.points ?? 0}</h3>
        </div>

        <div style={styles.card}>
          <h3>🏆 Tier: {loyalty?.tier ?? "N/A"}</h3>
        </div>

        <div style={styles.card}>
          <h3>🔔 Message:</h3>
          <p>{engagement?.message ?? "No message available"}</p>
        </div>
      </div>
    </>
  );
};

export default Dashboard;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "20px",
  },
  card: {
    backgroundColor: "#f5f5f5",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "8px",
  },
};
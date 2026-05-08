import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

interface Customer {
  userId: number;
  totalSpent: number;
}

interface Product {
  productName: string;
  totalSales: number;
}

interface AnalyticsData {
  revenue: number;
  topCustomers: Customer[];
  topProducts: Product[];
}

const Analytics: React.FC = () => {
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get("/analytics");
        setData(res.data);
      } catch (err) {
        console.error("Analytics error:", err);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>📊 Analytics Dashboard</h2>

        {/* Revenue */}
        <div style={styles.card}>
          <h3>💰 Total Revenue</h3>
          <p>{data?.revenue ?? 0}</p>
        </div>

        {/* Top Customers */}
        <div style={styles.card}>
          <h3>🏆 Top Customers</h3>
          {data?.topCustomers.map((c, i) => (
            <p key={i}>
              User {c.userId} — ₹{c.totalSpent}
            </p>
          ))}
        </div>

        {/* Top Products */}
        <div style={styles.card}>
          <h3>🛍️ Top Products</h3>
          {data?.topProducts.map((p, i) => (
            <p key={i}>
              {p.productName} — {p.totalSales} sales
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default Analytics;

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
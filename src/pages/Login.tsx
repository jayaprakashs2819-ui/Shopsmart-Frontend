import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import spaceBg from "../assets/ShopsmartLoginPageImg.png";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      const res = await api.post("/users/login", {
        email,
        password,
      });

      const token =
        res.data.token ||
        res.data.jwt ||
        res.data.accessToken;

      const userId =
        res.data.userId ||
        res.data.id ||
        res.data.user?.id;

      if (!token) {
        throw new Error("Token not found");
      }

      localStorage.setItem("token", token);

      if (userId) {
        localStorage.setItem("userId", userId.toString());
      }

      alert("Login Successful ✅");

      navigate("/dashboard");

    } catch (err: any) {
      console.error(err);

      const message =
        err.response?.data?.message ||
        err.response?.data ||
        "Login Failed";

      alert(message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "#f4f7ff",
        padding: "20px",
      }}
    >
      {/* MAIN CONTAINER */}
      <div
        className="d-flex"
        style={{
          width: "1350px",
          height: "760px",
          background: "white",
          borderRadius: "40px",
          overflow: "hidden",
          boxShadow: "0 15px 50px rgba(0,0,0,0.15)",
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            width: "52%",
            height: "100%",
            backgroundImage: `url(${spaceBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* RIGHT LOGIN */}
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            width: "48%",
            height: "100%",
            padding: "30px 45px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "580px",
            }}
          >
            {/* TITLE */}
            <div className="text-center mb-4">
              <h4
                style={{
                  color: "#2563eb",
                  fontWeight: "600",
                }}
              >
                Welcome Back!
              </h4>

              <h1
                className="fw-bold mt-3"
                style={{
                  fontSize: "42px",
                  color: "#111827",
                  lineHeight: "1.2",
                }}
              >
                Login to{" "}
                <span style={{ color: "#2563eb" }}>
                  ShopSmart
                </span>
              </h1>

              <p
                className="mt-3"
                style={{
                  color: "#6b7280",
                  fontSize: "17px",
                }}
              >
                Enter your credentials to access your account
              </p>
            </div>

            {/* EMAIL */}
            <div className="mb-4">
              <label className="fw-bold mb-2 d-block">
                Email Address
              </label>

              <input
                type="email"
                className="form-control p-3 rounded-4"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  fontSize: "16px",
                }}
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-4">
              <label className="fw-bold mb-2 d-block">
                Password
              </label>

              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control p-3 rounded-4"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    fontSize: "16px",
                    paddingRight: "55px",
                  }}
                />

                <i
                  className={
                    showPassword
                      ? "bi bi-eye-slash-fill"
                      : "bi bi-eye-fill"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  style={{
                    position: "absolute",
                    right: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    fontSize: "20px",
                    color: "#9ca3af",
                  }}
                ></i>
              </div>
            </div>

            {/* REMEMBER + FORGOT */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                />

                <label className="form-check-label">
                  Remember me
                </label>
              </div>

              <span
                style={{
                  color: "#2563eb",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Forgot password?
              </span>
            </div>

            {/* LOGIN BUTTON */}
            <button
              className="btn w-100 text-white rounded-4 p-3 fw-bold"
              onClick={handleLogin}
              disabled={loading}
              style={{
                background:
                  "linear-gradient(90deg, #2563eb, #3b82f6)",
                fontSize: "19px",
                border: "none",
              }}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {/* REGISTER */}
            <div className="text-center mt-4">
              <p
                style={{
                  fontSize: "17px",
                  color: "#4b5563",
                }}
              >
                Don't have an account?{" "}
                <span
                  onClick={() => navigate("/register")}
                  style={{
                    color: "#2563eb",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  Register here
                </span>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
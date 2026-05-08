import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import registerBg from "../assets/ShopSmartRegisterImg.jpeg";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter valid email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await api.post("/users/register", {
        name,
        email,
        password,
        role,
      });

      alert("Registration Successful ✅");

      navigate("/");

    } catch (err: any) {
      console.error(err);

      const message =
        err.response?.data?.message ||
        err.response?.data ||
        "Registration Failed";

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
            backgroundImage: `url(${registerBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* RIGHT REGISTER */}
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
                Create Account
              </h4>

              <h1
                className="fw-bold mt-3"
                style={{
                  fontSize: "42px",
                  color: "#111827",
                  lineHeight: "1.2",
                }}
              >
                Join{" "}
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
                Create your account to start smart shopping
              </p>
            </div>

            {/* NAME */}
            <div className="mb-3">
              <label className="fw-bold mb-2 d-block">
                Full Name
              </label>

              <input
                type="text"
                className="form-control p-3 rounded-4"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="fw-bold mb-2 d-block">
                Email Address
              </label>

              <input
                type="email"
                className="form-control p-3 rounded-4"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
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

            {/* ROLE */}
            <div className="mb-4">
              <label className="fw-bold mb-2 d-block">
                Role
              </label>

              <select
                className="form-select p-3 rounded-4"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="CUSTOMER">
                  Customer
                </option>

                <option value="RETAILER">
                  Retailer
                </option>
              </select>
            </div>

            {/* REGISTER BUTTON */}
            <button
              className="btn w-100 text-white rounded-4 p-3 fw-bold"
              onClick={handleRegister}
              disabled={loading}
              style={{
                background:
                  "linear-gradient(90deg, #2563eb, #3b82f6)",
                fontSize: "19px",
                border: "none",
              }}
            >
              {loading ? "Registering..." : "Create Account"}
            </button>

            {/* LOGIN */}
            <div className="text-center mt-4">
              <p
                style={{
                  fontSize: "17px",
                  color: "#4b5563",
                }}
              >
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/login")}
                  style={{
                    color: "#2563eb",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  Login here
                </span>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
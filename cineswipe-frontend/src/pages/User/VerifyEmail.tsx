import React, { useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./Style.css";
import { verifyEmail } from "../../services/authService";

const VerifyEmail: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, isVerified, checkAuth } = useAuth();
  const verifiedTokenRef = useRef<string | null>(null);

  const tokenParam = searchParams.get("token");

  useEffect(() => {
    const verify = async () => {
      if (!tokenParam) {
        setError("Missing verification token.");
        return;
      }

      if (verifiedTokenRef.current === tokenParam) return;
      verifiedTokenRef.current = tokenParam;

      try {
        const data = await verifyEmail(tokenParam);

        setMessage(data.message || "Email verified successfully.");
        await checkAuth();
      } catch (err) {
        if (err instanceof Error) setError(err.message);
      }
    };

    verify();
  }, [tokenParam, checkAuth]);

  const renderButton = () => {
    if (!isAuthenticated) {
      return (
        <button onClick={() => navigate("/login")} className="button">
          Go to Login
        </button>
      );
    }

    if (!isVerified) {
      return (
        <button onClick={() => navigate("/resend-verification")} className="button">
          Resend Verification
        </button>
      );
    }

    return (
      <button onClick={() => navigate("/groups")} className="button">
        Continue to Groups
      </button>
    );
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 style={{ textAlign: "center" }}>Email Verification</h2>

        {message && <p style={{ color: "green" }}>{message}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          {renderButton()}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;

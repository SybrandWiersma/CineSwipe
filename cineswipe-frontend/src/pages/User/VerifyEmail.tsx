import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import "./Style.css";

const VerifyEmail: React.FC = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated, isVerified, checkAuth } = useAuth();

  const tokenParam = searchParams.get("token");

  useEffect(() => {
    const verify = async () => {
      if (!tokenParam) {
        setError("Missing verification token.");
        return;
      }

      try {
        const res = await fetch(`/api/user/verify-email?token=${tokenParam}`, {
          credentials: "include",
        });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error || "Verification failed");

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

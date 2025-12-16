import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import AuthLayout from "../../layout/AuthLayout";

const VerifyEmail = () => {
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (loading) return; // 🔒 prevent double submit

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const res = await api.post("/auth/verify-email", { code });

      setMessage(res.data.message);

      // ✅ Redirect after success
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Verify Your Email"
      subtitle="Enter the 6-digit code sent to your email"
    >
      <form onSubmit={submit} className="space-y-4">
        <input
          placeholder="Enter OTP"
          className="input"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          disabled={loading}
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {message && <p className="text-green-600 text-sm">{message}</p>}

        <button className="btn-primary" disabled={loading}>
          {loading ? "Verifying..." : "Verify Email"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default VerifyEmail;

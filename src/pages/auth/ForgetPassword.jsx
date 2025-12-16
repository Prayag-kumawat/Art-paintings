import { useState } from "react";
import api from "../../services/api";
import AuthLayout from "../../layout/AuthLayout";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/forgot-password", { email });
      setMsg(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Error");
    }
  };

  return (
    <AuthLayout title="Forgot Password" subtitle="We’ll send you a reset link">
      <form onSubmit={submit} className="space-y-4">
        <input
          placeholder="Email"
          className="input"
          onChange={(e) => setEmail(e.target.value)}
        />

        {msg && <p className="text-green-600 text-sm">{msg}</p>}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className="btn-primary">Send Reset Link</button>
      </form>
    </AuthLayout>
  );
};

export default ForgetPassword;

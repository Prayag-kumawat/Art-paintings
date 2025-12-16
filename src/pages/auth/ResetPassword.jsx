import { useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import AuthLayout from "../../layout/AuthLayout";

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/auth/reset-password/${token}`, { password });
      setMsg(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <AuthLayout title="Reset Password" subtitle="Create a new secure password">
      <form onSubmit={submit} className="space-y-4">
        <input
          type="password"
          placeholder="New Password"
          className="input"
          onChange={(e) => setPassword(e.target.value)}
        />

        {msg && <p className="text-green-600 text-sm">{msg}</p>}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className="btn-primary">Reset Password</button>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;

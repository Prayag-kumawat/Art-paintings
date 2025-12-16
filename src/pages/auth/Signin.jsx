import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "../../layout/AuthLayout";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
    remember: false,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signin(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to explore original artworks"
    >
      <form onSubmit={submit} className="space-y-4">
        <input
          placeholder="Email or Username"
          className="input"
          onChange={(e) => setForm({ ...form, identifier: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="input"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            onChange={(e) => setForm({ ...form, remember: e.target.checked })}
          />
          Remember me
        </label>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button disabled={loading} className="btn-primary">
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Signin;

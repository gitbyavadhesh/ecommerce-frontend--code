
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
   const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("Login payload:", { email, password });
    setErr("");
    setMsg("");
    try {
      await login({email, password});
      setMsg("Login successful! Redirecting to products list...");

      // 👇 5 sec ke baad redirect
    setTimeout(() => {
      navigate("/products");
    }, 5000);

    } catch (error) {
      setErr(error?.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Login</h2>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={onSubmit} className="mt-3">
        <div className="mb-3">
          <input className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <input className="form-control" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
    

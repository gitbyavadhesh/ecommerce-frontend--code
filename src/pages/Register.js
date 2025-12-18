import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log({ name, email, password });
    setMsg(""); setErr("");
    try {
      const res = await register({ name, email, password });
      setMsg(res.message || "Registered");
       setTimeout(() => {
        navigate("/login");
      }, 5000);

    } catch (error) {
      setErr(error?.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Register</h2>
      {msg && <div className="alert alert-success">{msg}</div>}
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={onSubmit} className="mt-3">
        <div className="mb-3">
          <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="mb-3">
          <input className="form-control" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mb-3">
          <input className="form-control" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-success">Create account</button>
      </form>
    </div>
  );
}

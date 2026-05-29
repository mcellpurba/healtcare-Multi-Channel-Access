import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await registerUser({ nama, email, password });
      setSuccess("Register berhasil! Silakan login.");
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      const msg =
        err.response?.data?.message || "Register gagal, coba lagi.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid">

      <div className="row vh-100">

        <div className="col-md-6 bg-success text-white d-none d-md-flex justify-content-center align-items-center">
          <div className="text-center">
            <h1 className="fw-bold">HealthCare System</h1>
            <p>Daftar akun untuk konsultasi kesehatan</p>
          </div>
        </div>

        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <div style={{ width: "400px" }}>

            <h2 className="fw-bold mb-4 text-center">Register</h2>

            {error && (
              <div className="alert alert-danger py-2">{error}</div>
            )}
            {success && (
              <div className="alert alert-success py-2">{success}</div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label>Nama</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Masukkan nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Masukkan email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? "Sedang mendaftar..." : "Register"}
              </button>

            </form>

            <p className="text-center mt-3">
              Sudah punya akun?
              <Link to="/"> Login</Link>
            </p>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Register;
import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Konsultasi() {
  const [keluhan, setKeluhan] = useState("");
  const [history, setHistory] = useState([]);
  const [user] = useState(() => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  });

  const fetchHistory = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/konsultasi/user/${userId}`);
      setHistory(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (user && user.id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchHistory(user.id);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!keluhan.trim()) return;

    try {
      await axios.post("http://localhost:5000/api/konsultasi", {
        user_id: user?.id || 1, // Fallback if no user found
        keluhan,
      });
      alert("Konsultasi berhasil dikirim");
      setKeluhan("");
      if (user) {
        fetchHistory(user.id);
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid p-4">
        <h2 className="fw-bold mb-4">Konsultasi Kesehatan</h2>

        <div className="row">
          <div className="col-md-7">
            <div className="card shadow border-0 mb-4">
              <div className="card-header bg-white">
                <h5 className="mb-0 fw-bold">Riwayat Konsultasi</h5>
              </div>
              <div className="card-body" style={{ maxHeight: "500px", overflowY: "auto" }}>
                {history.length === 0 ? (
                  <p className="text-muted text-center my-4">Belum ada riwayat konsultasi.</p>
                ) : (
                  history.map((kon) => (
                    <div key={kon.id} className="mb-4">
                      {/* Pesan User */}
                      <div className="d-flex flex-column align-items-end mb-2">
                        <div className="bg-primary text-white p-3 rounded shadow-sm" style={{ maxWidth: "80%" }}>
                          <strong>Anda:</strong>
                          <p className="mb-0 mt-1">{kon.keluhan}</p>
                        </div>
                        <small className="text-muted mt-1" style={{ fontSize: "0.8rem" }}>
                          {new Date(kon.created_at).toLocaleString('id-ID')}
                        </small>
                      </div>
                      
                      {/* Balasan Admin */}
                      {kon.balasan && (
                        <div className="d-flex flex-column align-items-start mt-2">
                          <div className="bg-light p-3 rounded shadow-sm border" style={{ maxWidth: "80%" }}>
                            <strong>Admin:</strong>
                            <p className="mb-0 mt-1">{kon.balasan}</p>
                          </div>
                          <small className="text-muted mt-1" style={{ fontSize: "0.8rem" }}>
                            Status: <span className="text-success fw-semibold">{kon.status}</span>
                          </small>
                        </div>
                      )}
                      
                      {/* Kalau belum dibalas */}
                      {!kon.balasan && (
                        <div className="d-flex flex-column align-items-start mt-2">
                          <small className="text-muted fst-italic">
                            Menunggu balasan admin... (Status: {kon.status})
                          </small>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="col-md-5">
            <div className="card shadow border-0">
              <div className="card-header bg-white">
                <h5 className="mb-0 fw-bold">Kirim Pesan Baru</h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Keluhan Kesehatan Anda</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Ceritakan masalah atau keluhan kesehatan Anda di sini..."
                      value={keluhan}
                      onChange={(e) => setKeluhan(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Kirim Konsultasi
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Konsultasi;
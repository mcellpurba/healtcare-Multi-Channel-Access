import { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function AdminReply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [balasan, setBalasan] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/konsultasi/${id}/reply`, {
        balasan
      });
      alert("Balasan berhasil dikirim ke pengguna dan Telegram!");
      navigate("/admin");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat mengirim balasan");
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid p-4">
        <h2 className="fw-bold mb-4">Balas Konsultasi</h2>
        
        <div className="card shadow border-0" style={{ maxWidth: "600px" }}>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Pesan Balasan</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Ketikkan balasan untuk pengguna (akan dikirim ke Telegram juga)..."
                  value={balasan}
                  onChange={(e) => setBalasan(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Kirim Balasan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReply;

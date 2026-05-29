import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const [stats, setStats] = useState({ totalUsers: 0, totalKonsultasi: 0 });
  const [konsultasi, setKonsultasi] = useState([]);

  const fetchData = async () => {
    try {
      const statsRes = await axios.get("http://localhost:5000/api/konsultasi/stats");
      setStats(statsRes.data);

      const konRes = await axios.get("http://localhost:5000/api/konsultasi");
      setKonsultasi(konRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus konsultasi ini?")) {
      try {
        await axios.delete(`http://localhost:5000/api/konsultasi/${id}`);
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid p-4">
        <h2 className="fw-bold">Dashboard Admin</h2>

        <div className="row mt-4">
          <div className="col-md-3">
            <div className="card shadow border-0">
              <div className="card-body">
                <h5>Total User</h5>
                <h1 className="fw-bold text-primary">{stats.totalUsers}</h1>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow border-0">
              <div className="card-body">
                <h5>Total Konsultasi</h5>
                <h1 className="fw-bold text-success">{stats.totalKonsultasi}</h1>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h4 className="fw-bold mb-3">Daftar Konsultasi</h4>
          <div className="card shadow border-0">
            <div className="card-body">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>No</th>
                    <th>Nama User</th>
                    <th>Keluhan</th>
                    <th>Balasan</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {konsultasi.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">Belum ada konsultasi</td>
                    </tr>
                  ) : (
                    konsultasi.map((kon, index) => (
                      <tr key={kon.id}>
                        <td>{index + 1}</td>
                        <td>{kon.user_nama}</td>
                        <td>{kon.keluhan}</td>
                        <td>{kon.balasan || "-"}</td>
                        <td>
                          <span className={`badge ${kon.status === 'Selesai' ? 'bg-success' : 'bg-warning'}`}>
                            {kon.status || 'Pending'}
                          </span>
                        </td>
                        <td>
                          {kon.status !== 'Selesai' && (
                            <Link to={`/admin/reply/${kon.id}`} className="btn btn-sm btn-primary me-2">
                              Balas
                            </Link>
                          )}
                          {kon.status === 'Selesai' && (
                            <button onClick={() => handleDelete(kon.id)} className="btn btn-sm btn-danger">
                              Hapus
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
import Sidebar from "../components/Sidebar";

function Dashboard() {

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container-fluid p-4">

        <h2 className="fw-bold">
          Dashboard User
        </h2>

        <div className="row mt-4">

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h5>Total Konsultasi</h5>

                <h1 className="fw-bold text-primary">
                  10
                </h1>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h5>Konsultasi Pending</h5>

                <h1 className="fw-bold text-warning">
                  4
                </h1>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0">

              <div className="card-body">

                <h5>Konsultasi Selesai</h5>

                <h1 className="fw-bold text-success">
                  6
                </h1>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
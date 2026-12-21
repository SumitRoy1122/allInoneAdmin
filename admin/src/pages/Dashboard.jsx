function Dashboard() {

    return (
        <>
            <div className="page-header">

                <div>
                    <h2>Dashboard</h2>
                    <p>Welcome to Blog Admin</p>
                </div>

            </div>

            <div className="row g-4">

                <div className="col-md-6 col-xl-3">

                    <div className="dashboard-card">

                        <div>
                            <h6>Total Posts</h6>
                            <h2>25</h2>
                        </div>

                        <i className="bi bi-file-text"></i>

                    </div>

                </div>

                <div className="col-md-6 col-xl-3">

                    <div className="dashboard-card">

                        <div>
                            <h6>Total Pages</h6>
                            <h2>12</h2>
                        </div>

                        <i className="bi bi-file-earmark"></i>

                    </div>

                </div>

                <div className="col-md-6 col-xl-3">

                    <div className="dashboard-card">

                        <div>
                            <h6>Total Users</h6>
                            <h2>8</h2>
                        </div>

                        <i className="bi bi-people"></i>

                    </div>

                </div>

                <div className="col-md-6 col-xl-3">

                    <div className="dashboard-card">

                        <div>
                            <h6>Published</h6>
                            <h2>18</h2>
                        </div>

                        <i className="bi bi-check-circle"></i>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Dashboard;
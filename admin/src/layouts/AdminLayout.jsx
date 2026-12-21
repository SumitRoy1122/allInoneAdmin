import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

function AdminLayout() {
    return (
        <div className="admin-wrapper">

            <Sidebar />

            <div className="main-content">

                <Navbar />

                <main className="content-area">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default AdminLayout;
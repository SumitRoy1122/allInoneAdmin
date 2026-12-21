import { useNavigate } from 'react-router-dom';

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem('token');
        localStorage.removeItem('admin');

        navigate('/login');
    };

    return (
        <header className="top-navbar">

            <div>
                <button className="btn btn-light">
                    <i className="bi bi-list"></i>
                </button>
            </div>

            <div className="navbar-right">

                <button className="btn btn-light me-2">
                    <i className="bi bi-bell"></i>
                </button>

                <div className="dropdown">

                    <button
                        className="btn btn-light dropdown-toggle"
                        data-bs-toggle="dropdown"
                    >
                        <i className="bi bi-person-circle me-2"></i>
                        Admin
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end">

                        <li>
                            <button
                                className="dropdown-item"
                                onClick={logout}
                            >
                                <i className="bi bi-box-arrow-right me-2"></i>
                                Logout
                            </button>
                        </li>

                    </ul>

                </div>

            </div>

        </header>
    );
}

export default Navbar;
import { NavLink } from 'react-router-dom';

function Sidebar() {

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <i className="bi bi-speedometer2"></i>
                <span>Blog Admin</span>
            </div>

            <ul className="sidebar-menu">

                <li>
                    <NavLink to="/admin">
                        <i className="bi bi-house"></i>
                        <span>Dashboard</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin/posts">
                        <i className="bi bi-file-text"></i>
                        <span>Posts</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin/pages">
                        <i className="bi bi-file-earmark"></i>
                        <span>Pages</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin/users">
                        <i className="bi bi-people"></i>
                        <span>Users</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin/categories">
                        <i className="bi bi-folder"></i>
                        <span>Categories</span>
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/admin/products">
                        <i className="bi bi-box-seam"></i>
                        <span>Products</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/admin/theme">
                        <i className="bi bi-palette"></i>
                        <span>Theme</span>
                    </NavLink>
                </li>
                <li>
                <NavLink to="/admin/theme/sliders">
                    <i className="bi bi-images"></i>
                    <span>Slider</span>
                </NavLink>
            </li>

            <li>
                <NavLink to="/admin/theme/menus">
                    <i className="bi bi-list-nested"></i>
                    <span>Menus</span>
                </NavLink>
            </li>

            </ul>

        </aside>
    );
}

export default Sidebar;
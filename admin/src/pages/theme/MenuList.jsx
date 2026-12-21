import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

function MenuList() {

    const navigate = useNavigate();

    const emptyForm = {
        name: '',
        location: 'header',
        status: 'active'
    };

    const [menus, setMenus] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // --------------------------------------------------
    // FETCH MENUS
    // --------------------------------------------------

    const fetchMenus = async () => {
        try {
            setLoading(true);

            const response = await api.get('/menus');

            if (response.data.success) {
                setMenus(response.data.data || []);
            }

        } catch (error) {
            console.error('Fetch Menus Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to load menus'
            );

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchMenus();
    }, []);


    // --------------------------------------------------
    // HANDLE INPUT
    // --------------------------------------------------

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };


    // --------------------------------------------------
    // RESET FORM
    // --------------------------------------------------

    const resetForm = () => {

        setForm(emptyForm);
        setEditingId(null);
    };


    // --------------------------------------------------
    // EDIT MENU
    // --------------------------------------------------

    const editMenu = (menu) => {

        setEditingId(menu.id);

        setForm({
            name: menu.name || '',
            location: menu.location || 'header',
            status: menu.status || 'active'
        });

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };


    // --------------------------------------------------
    // SUBMIT MENU
    // --------------------------------------------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.name.trim()) {

            alert('Menu name is required');

            return;
        }

        setSaving(true);

        try {

            let response;

            if (editingId) {

                response = await api.put(
                    `/menus/${editingId}`,
                    form
                );

            } else {

                response = await api.post(
                    '/menus',
                    form
                );
            }


            if (response.data.success) {

                alert(
                    editingId
                        ? 'Menu updated successfully'
                        : 'Menu created successfully'
                );

                resetForm();

                fetchMenus();
            }

        } catch (error) {

            console.error('Save Menu Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to save menu'
            );

        } finally {

            setSaving(false);
        }
    };


    // --------------------------------------------------
    // DELETE MENU
    // --------------------------------------------------

    const deleteMenu = async (id) => {

        if (
            !window.confirm(
                'Are you sure you want to delete this menu?\n\nAll menu items inside this menu will also be deleted.'
            )
        ) {
            return;
        }

        try {

            const response = await api.delete(
                `/menus/${id}`
            );

            if (response.data.success) {

                alert('Menu deleted successfully');

                if (editingId === id) {
                    resetForm();
                }

                fetchMenus();
            }

        } catch (error) {

            console.error('Delete Menu Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to delete menu'
            );
        }
    };


    // --------------------------------------------------
    // OPEN MENU BUILDER
    // --------------------------------------------------

    const openMenuBuilder = (id) => {
        navigate(`/admin/menus/${id}`);
    };


    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (
        <div>

            {/* PAGE HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Menus
                    </h2>

                    <p className="text-muted mb-0">
                        Create and manage your website navigation menus
                    </p>

                </div>

            </div>


            {/* ADD / EDIT MENU */}
            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <div>

                            <h5 className="mb-1">
                                {editingId
                                    ? 'Edit Menu'
                                    : 'Create Menu'
                                }
                            </h5>

                            <small className="text-muted">
                                {editingId
                                    ? 'Update menu information'
                                    : 'Create a new navigation menu'
                                }
                            </small>

                        </div>


                        {editingId && (

                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                onClick={resetForm}
                            >

                                <i className="bi bi-x-lg me-1"></i>

                                Cancel

                            </button>

                        )}

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="row">


                            {/* MENU NAME */}
                            <div className="col-md-5 mb-3">

                                <label className="form-label">
                                    Menu Name *
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Main Menu"
                                    required
                                />

                                <small className="text-muted">
                                    Example: Main Menu, Header Menu,
                                    Footer Menu
                                </small>

                            </div>


                            {/* LOCATION */}
                            <div className="col-md-3 mb-3">

                                <label className="form-label">
                                    Location
                                </label>

                                <select
                                    name="location"
                                    className="form-select"
                                    value={form.location}
                                    onChange={handleChange}
                                >

                                    <option value="header">
                                        Header
                                    </option>

                                    <option value="footer">
                                        Footer
                                    </option>

                                </select>

                            </div>


                            {/* STATUS */}
                            <div className="col-md-2 mb-3">

                                <label className="form-label">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    className="form-select"
                                    value={form.status}
                                    onChange={handleChange}
                                >

                                    <option value="active">
                                        Active
                                    </option>

                                    <option value="inactive">
                                        Inactive
                                    </option>

                                </select>

                            </div>


                            {/* BUTTON */}
                            <div className="col-md-2 mb-3 d-flex align-items-end">

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={saving}
                                >

                                    <i className="bi bi-check-lg me-2"></i>

                                    {saving
                                        ? 'Saving...'
                                        : editingId
                                            ? 'Update'
                                            : 'Create'
                                    }

                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>


            {/* MENU LIST */}
            <div className="card border-0 shadow-sm">

                <div className="card-body">


                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <div>

                            <h5 className="mb-1">
                                Menu List
                            </h5>

                            <small className="text-muted">
                                Manage your header and footer menus
                            </small>

                        </div>

                        <span className="badge bg-secondary">
                            {menus.length} Menus
                        </span>

                    </div>


                    {/* LOADING */}
                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            />

                            <div className="mt-2 text-muted">
                                Loading menus...
                            </div>

                        </div>

                    ) : menus.length === 0 ? (

                        /* EMPTY */
                        <div className="text-center py-5">

                            <i className="bi bi-list fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No menus found
                            </h5>

                            <p className="text-muted">
                                Create your first navigation menu above.
                            </p>

                        </div>

                    ) : (

                        /* TABLE */
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>

                                    <tr>

                                        <th width="70">
                                            #
                                        </th>

                                        <th>
                                            Menu Name
                                        </th>

                                        <th width="150">
                                            Location
                                        </th>

                                        <th width="120">
                                            Status
                                        </th>

                                        <th width="280">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {menus.map((menu) => (

                                        <tr key={menu.id}>

                                            {/* ID */}
                                            <td>
                                                {menu.id}
                                            </td>


                                            {/* NAME */}
                                            <td>

                                                <div className="d-flex align-items-center">

                                                    <div
                                                        className="rounded bg-light d-flex align-items-center justify-content-center me-3"
                                                        style={{
                                                            width: '42px',
                                                            height: '42px'
                                                        }}
                                                    >

                                                        <i className="bi bi-list fs-5 text-primary"></i>

                                                    </div>


                                                    <div>

                                                        <strong>
                                                            {menu.name}
                                                        </strong>

                                                        <div className="small text-muted">

                                                            Menu ID: {menu.id}

                                                        </div>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* LOCATION */}
                                            <td>

                                                {menu.location === 'header' ? (

                                                    <span className="badge bg-primary">

                                                        <i className="bi bi-layout-text-window-reverse me-1"></i>

                                                        Header

                                                    </span>

                                                ) : (

                                                    <span className="badge bg-dark">

                                                        <i className="bi bi-layout-text-sidebar-reverse me-1"></i>

                                                        Footer

                                                    </span>

                                                )}

                                            </td>


                                            {/* STATUS */}
                                            <td>

                                                {menu.status === 'active' ? (

                                                    <span className="badge bg-success">

                                                        Active

                                                    </span>

                                                ) : (

                                                    <span className="badge bg-secondary">

                                                        Inactive

                                                    </span>

                                                )}

                                            </td>


                                            {/* ACTIONS */}
                                            <td>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-primary me-2"
                                                    onClick={() =>
                                                        openMenuBuilder(menu.id)
                                                    }
                                                    title="Manage Menu Items"
                                                >

                                                    <i className="bi bi-list-nested me-1"></i>

                                                    Manage Items

                                                </button>

                                                


                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-primary me-2"
                                                    onClick={() =>
                                                        editMenu(menu)
                                                    }
                                                    title="Edit"
                                                >

                                                    <i className="bi bi-pencil"></i>

                                                </button>


                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        deleteMenu(menu.id)
                                                    }
                                                    title="Delete"
                                                >

                                                    <i className="bi bi-trash"></i>

                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default MenuList;


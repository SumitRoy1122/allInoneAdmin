import { useEffect, useState } from 'react';
import api from '../../services/api';

function UserList() {

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [uploadingAvatar, setUploadingAvatar] = useState(false);

    const [form, setForm] = useState({
        fname: '',
        lname: '',
        email: '',
        password: '',
        bio: '',
        status: 'active',
        uniqueid: '',
        usertype: 'author',
        avatar: ''
    });


    // ----------------------------------------
    // Load users
    // ----------------------------------------

    const fetchUsers = async () => {

        try {

            setLoading(true);

            const response = await api.get('/users');

            if (response.data.success) {

                setUsers(response.data.data || []);

            } else {

                alert(
                    response.data.message ||
                    'Failed to load users'
                );

            }

        } catch (error) {

            console.error(
                'Fetch users error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to load users'
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchUsers();

    }, []);


    // ----------------------------------------
    // Handle input
    // ----------------------------------------

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };


    // ----------------------------------------
    // Reset form
    // ----------------------------------------

    const resetForm = () => {

        setForm({
            fname: '',
            lname: '',
            email: '',
            password: '',
            bio: '',
            status: 'active',
            uniqueid: '',
            usertype: 'author',
            avatar: ''
        });

        setEditingId(null);

        setShowForm(false);

    };


    // ----------------------------------------
    // Add user
    // ----------------------------------------

    const handleAdd = () => {

        setForm({
            fname: '',
            lname: '',
            email: '',
            password: '',
            bio: '',
            status: 'active',
            uniqueid: '',
            usertype: 'author',
            avatar: ''
        });

        setEditingId(null);

        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    };


    // ----------------------------------------
    // Edit user
    // ----------------------------------------

    const handleEdit = async (id) => {

        try {

            const response = await api.get(
                `/users/${id}`
            );

            if (response.data.success) {

                const user = response.data.data;

                setForm({
                    fname: user.fname || '',
                    lname: user.lname || '',
                    email: user.email || '',
                    password: '',
                    bio: user.bio || '',
                    status: user.status || 'active',
                    uniqueid: user.uniqueid || '',
                    usertype: user.usertype || 'author',
                    avatar: user.avatar || ''
                });

                setEditingId(id);

                setShowForm(true);

                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

            }

        } catch (error) {

            console.error(
                'Get user error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to load user'
            );

        }

    };


    // ----------------------------------------
    // Upload avatar
    // ----------------------------------------

    const handleAvatarUpload = async (e) => {

        const file = e.target.files[0];

        if (!file) {
            return;
        }


        // Image validation

        if (!file.type.startsWith('image/')) {

            alert(
                'Please select an image file.'
            );

            e.target.value = '';

            return;

        }


        // 5MB limit

        if (file.size > 5 * 1024 * 1024) {

            alert(
                'Image size must be less than 5MB.'
            );

            e.target.value = '';

            return;

        }


        const formData = new FormData();

        formData.append(
            'image',
            file
        );


        try {

            setUploadingAvatar(true);

            const response = await api.post(
                '/users/upload-avatar',
                formData,
                {
                    headers: {
                        'Content-Type':
                            'multipart/form-data'
                    }
                }
            );


            if (response.data.success) {

                setForm(prev => ({
                    ...prev,
                    avatar: response.data.url
                }));

            } else {

                alert(
                    response.data.message ||
                    'Avatar upload failed'
                );

            }

        } catch (error) {

            console.error(
                'Avatar upload error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Avatar upload failed'
            );

        } finally {

            setUploadingAvatar(false);

            e.target.value = '';

        }

    };


    // ----------------------------------------
    // Remove avatar
    // ----------------------------------------

    const removeAvatar = () => {

        setForm(prev => ({
            ...prev,
            avatar: ''
        }));

    };


    // ----------------------------------------
    // Save user
    // ----------------------------------------

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!form.fname.trim()) {

            alert(
                'Please enter first name.'
            );

            return;

        }


        if (!form.email.trim()) {

            alert(
                'Please enter email.'
            );

            return;

        }


        if (!editingId && !form.password.trim()) {

            alert(
                'Please enter password.'
            );

            return;

        }


        try {

            setSaving(true);

            let response;

            const userData = {
                fname: form.fname,
                lname: form.lname,
                email: form.email,
                bio: form.bio,
                status: form.status,
                uniqueid: form.uniqueid,
                usertype: form.usertype,
                avatar: form.avatar
            };


            // Only send password if entered

            if (form.password.trim()) {

                userData.password =
                    form.password;

            }


            if (editingId) {

                response = await api.put(
                    `/users/${editingId}`,
                    userData
                );

            } else {

                response = await api.post(
                    '/users',
                    userData
                );

            }


            if (response.data.success) {

                alert(
                    editingId
                        ? 'User updated successfully.'
                        : 'User created successfully.'
                );

                resetForm();

                fetchUsers();

            } else {

                alert(
                    response.data.message ||
                    'Failed to save user'
                );

            }

        } catch (error) {

            console.error(
                'Save user error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to save user'
            );

        } finally {

            setSaving(false);

        }

    };


    // ----------------------------------------
    // Delete user
    // ----------------------------------------

    const handleDelete = async (id) => {

        if (!window.confirm(
            'Are you sure you want to delete this user?'
        )) {

            return;

        }


        try {

            const response = await api.delete(
                `/users/${id}`
            );


            if (response.data.success) {

                alert(
                    'User deleted successfully.'
                );

                fetchUsers();

            } else {

                alert(
                    response.data.message ||
                    'Failed to delete user'
                );

            }

        } catch (error) {

            console.error(
                'Delete user error:',
                error
            );

            alert(
                error.response?.data?.message ||
                'Failed to delete user'
            );

        }

    };


    // ----------------------------------------
    // Render
    // ----------------------------------------

    return (

        <div className="container-fluid">


            {/* ========================================
                PAGE HEADER
            ======================================== */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Users
                    </h2>

                    <p className="text-muted mb-0">
                        Manage admin and website users
                    </p>

                </div>


                {!showForm && (

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAdd}
                    >

                        <i className="bi bi-person-plus me-2"></i>

                        Add User

                    </button>

                )}

            </div>



            {/* ========================================
                ADD / EDIT FORM
            ======================================== */}

            {showForm && (

                <div className="card shadow-sm mb-4">

                    <div className="card-header bg-white">

                        <div className="d-flex justify-content-between align-items-center">

                            <h5 className="mb-0">

                                {editingId
                                    ? 'Edit User'
                                    : 'Add New User'
                                }

                            </h5>


                            <button
                                type="button"
                                className="btn btn-sm btn-outline-secondary"
                                onClick={resetForm}
                            >

                                <i className="bi bi-x-lg"></i>

                            </button>

                        </div>

                    </div>


                    <div className="card-body">

                        <form
                            onSubmit={handleSubmit}
                        >

                            <div className="row">


                                {/* =================================
                                    AVATAR
                                ================================= */}

                                <div className="col-md-12 mb-4">

                                    <label className="form-label">
                                        Avatar
                                    </label>


                                    <div className="border rounded p-3">

                                        {form.avatar ? (

                                            <div className="d-flex align-items-center gap-3">

                                                <img
                                                    src={form.avatar}
                                                    alt="Avatar"
                                                    className="rounded-circle"
                                                    style={{
                                                        width: '100px',
                                                        height: '100px',
                                                        objectFit: 'cover'
                                                    }}
                                                />


                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-danger"
                                                    onClick={removeAvatar}
                                                >

                                                    <i className="bi bi-trash me-1"></i>

                                                    Remove

                                                </button>

                                            </div>

                                        ) : (

                                            <>

                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    accept="image/*"
                                                    onChange={
                                                        handleAvatarUpload
                                                    }
                                                    disabled={
                                                        uploadingAvatar
                                                    }
                                                />


                                                {uploadingAvatar && (

                                                    <div className="mt-2">

                                                        <span
                                                            className="spinner-border spinner-border-sm me-2"
                                                        ></span>

                                                        Uploading avatar...

                                                    </div>

                                                )}


                                                <small className="text-muted d-block mt-2">

                                                    JPG, JPEG, PNG or WEBP.
                                                    Maximum 5MB.

                                                </small>

                                            </>

                                        )}

                                    </div>

                                </div>



                                {/* =================================
                                    FIRST NAME
                                ================================= */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">

                                        First Name

                                        <span className="text-danger">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="text"
                                        name="fname"
                                        className="form-control"
                                        value={form.fname}
                                        onChange={handleChange}
                                        placeholder="Enter first name"
                                        required
                                    />

                                </div>



                                {/* =================================
                                    LAST NAME
                                ================================= */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        Last Name
                                    </label>


                                    <input
                                        type="text"
                                        name="lname"
                                        className="form-control"
                                        value={form.lname}
                                        onChange={handleChange}
                                        placeholder="Enter last name"
                                    />

                                </div>



                                {/* =================================
                                    EMAIL
                                ================================= */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">

                                        Email

                                        <span className="text-danger">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="user@example.com"
                                        required
                                    />

                                </div>



                                {/* =================================
                                    PASSWORD
                                ================================= */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">

                                        Password

                                        {!editingId && (
                                            <span className="text-danger">
                                                *
                                            </span>
                                        )}

                                    </label>


                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        value={form.password}
                                        onChange={handleChange}
                                        placeholder={
                                            editingId
                                                ? 'Leave blank to keep current password'
                                                : 'Enter password'
                                        }
                                        required={!editingId}
                                    />

                                </div>



                                {/* =================================
                                    USER TYPE
                                ================================= */}

                                <div className="col-md-6 mb-3">

                                    <label className="form-label">
                                        User Type
                                    </label>


                                    <select
                                        name="usertype"
                                        className="form-select"
                                        value={form.usertype}
                                        onChange={handleChange}
                                    >

                                        <option value="admin">
                                            Admin
                                        </option>

                                        <option value="manager">
                                            Manager
                                        </option>

                                        <option value="editor">
                                            Editor
                                        </option>

                                        <option value="author">
                                            Author
                                        </option>

                                        <option value="user">
                                            User
                                        </option>

                                    </select>

                                </div>



                                {/* =================================
                                    STATUS
                                ================================= */}

                                <div className="col-md-6 mb-3">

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



                                {/* =================================
                                    UNIQUE ID
                                ================================= */}

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Unique ID
                                    </label>


                                    <input
                                        type="text"
                                        name="uniqueid"
                                        className="form-control"
                                        value={form.uniqueid}
                                        onChange={handleChange}
                                        placeholder="Optional unique identifier"
                                    />

                                </div>



                                {/* =================================
                                    BIO
                                ================================= */}

                                <div className="col-md-12 mb-4">

                                    <label className="form-label">
                                        Bio
                                    </label>


                                    <textarea
                                        name="bio"
                                        className="form-control"
                                        rows="4"
                                        value={form.bio}
                                        onChange={handleChange}
                                        placeholder="Write a short biography..."
                                    />

                                </div>



                                {/* =================================
                                    BUTTONS
                                ================================= */}

                                <div className="col-md-12">

                                    <div className="d-flex gap-2">

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={
                                                saving ||
                                                uploadingAvatar
                                            }
                                        >

                                            {saving ? (

                                                <>

                                                    <span
                                                        className="spinner-border spinner-border-sm me-2"
                                                    ></span>

                                                    Saving...

                                                </>

                                            ) : (

                                                <>

                                                    <i className="bi bi-check-lg me-2"></i>

                                                    {editingId
                                                        ? 'Update User'
                                                        : 'Create User'
                                                    }

                                                </>

                                            )}

                                        </button>


                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={resetForm}
                                        >

                                            Cancel

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </form>

                    </div>

                </div>

            )}



            {/* ========================================
                USER LIST
            ======================================== */}

            <div className="card shadow-sm">

                <div className="card-header bg-white">

                    <h5 className="mb-0">
                        User List
                    </h5>

                </div>


                <div className="card-body p-0">

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border"
                                role="status"
                            ></div>

                            <p className="text-muted mt-2 mb-0">
                                Loading users...
                            </p>

                        </div>

                    ) : users.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-people fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No users found
                            </h5>


                            <button
                                type="button"
                                className="btn btn-primary mt-2"
                                onClick={handleAdd}
                            >

                                Add First User

                            </button>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">

                                    <tr>

                                        <th>
                                            #
                                        </th>

                                        <th>
                                            User
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            User Type
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {users.map((user) => (

                                        <tr key={user.id}>

                                            {/* ID */}

                                            <td>
                                                {user.id}
                                            </td>


                                            {/* USER */}

                                            <td>

                                                <div className="d-flex align-items-center">

                                                    {user.avatar ? (

                                                        <img
                                                            src={user.avatar}
                                                            alt={`${user.fname} ${user.lname || ''}`}
                                                            className="rounded-circle me-2"
                                                            style={{
                                                                width: '45px',
                                                                height: '45px',
                                                                objectFit: 'cover'
                                                            }}
                                                        />

                                                    ) : (

                                                        <div
                                                            className="rounded-circle bg-light d-flex align-items-center justify-content-center me-2"
                                                            style={{
                                                                width: '45px',
                                                                height: '45px'
                                                            }}
                                                        >

                                                            <i className="bi bi-person text-muted"></i>

                                                        </div>

                                                    )}


                                                    <div>

                                                        <strong>

                                                            {user.fname}

                                                            {user.lname
                                                                ? ` ${user.lname}`
                                                                : ''
                                                            }

                                                        </strong>


                                                        {user.uniqueid && (

                                                            <small className="text-muted d-block">

                                                                ID:
                                                                {' '}
                                                                {user.uniqueid}

                                                            </small>

                                                        )}

                                                    </div>

                                                </div>

                                            </td>


                                            {/* EMAIL */}

                                            <td>

                                                {user.email}

                                            </td>


                                            {/* USER TYPE */}

                                            <td>

                                                <span
                                                    className={
                                                        `badge ${
                                                            user.usertype === 'admin'
                                                                ? 'bg-danger'
                                                                : user.usertype === 'manager'
                                                                    ? 'bg-warning text-dark'
                                                                    : user.usertype === 'editor'
                                                                        ? 'bg-primary'
                                                                        : 'bg-secondary'
                                                        }`
                                                    }
                                                >

                                                    {user.usertype || 'user'}

                                                </span>

                                            </td>


                                            {/* STATUS */}

                                            <td>

                                                <span
                                                    className={
                                                        `badge ${
                                                            user.status === 'active'
                                                                ? 'bg-success'
                                                                : 'bg-secondary'
                                                        }`
                                                    }
                                                >

                                                    {user.status}

                                                </span>

                                            </td>


                                            {/* CREATED */}

                                            <td>

                                                {user.createdat
                                                    ? new Date(
                                                        user.createdat
                                                    ).toLocaleDateString()
                                                    : user.created_at
                                                        ? new Date(
                                                            user.created_at
                                                        ).toLocaleDateString()
                                                        : '-'
                                                }

                                            </td>


                                            {/* ACTIONS */}

                                            <td>

                                                <div className="d-flex gap-1">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            handleEdit(
                                                                user.id
                                                            )
                                                        }
                                                        title="Edit"
                                                    >

                                                        <i className="bi bi-pencil"></i>

                                                    </button>


                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            handleDelete(
                                                                user.id
                                                            )
                                                        }
                                                        title="Delete"
                                                    >

                                                        <i className="bi bi-trash"></i>

                                                    </button>

                                                </div>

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

export default UserList;

import { useEffect, useState } from 'react';
import api from '../../services/api';
function CategoryList() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({
        parent_id: '',
        name: '',
        slug: '',
        description: '',
        image: '',
        status: 'active',
        sort_order: 0,
        meta_title: '',
        meta_description: ''

    });


    // ========================================
    // LOAD CATEGORIES
    // ========================================

    const fetchCategories = async () => {

        try {

            setLoading(true);

            const response =
                await api.get('/categories');


            if (response.data.success) {

                setCategories(
                    response.data.data || []
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to load categories'
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchCategories();

    }, []);


    // ========================================
    // SLUG
    // ========================================

    const generateSlug = (name) => {

        return name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

    };


    // ========================================
    // HANDLE NAME
    // ========================================

    const handleNameChange = (e) => {

        const name = e.target.value;


        setForm(prev => ({

            ...prev,

            name,

            slug: editingId
                ? prev.slug
                : generateSlug(name)

        }));

    };


    // ========================================
    // HANDLE INPUT
    // ========================================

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


    // ========================================
    // RESET
    // ========================================

    const resetForm = () => {

        setForm({

            parent_id: '',

            name: '',

            slug: '',

            description: '',

            image: '',

            status: 'active',

            sort_order: 0,

            meta_title: '',

            meta_description: ''

        });


        setEditingId(null);

        setShowForm(false);

    };


    // ========================================
    // ADD
    // ========================================

    const handleAdd = () => {

        resetForm();

        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    };


    // ========================================
    // EDIT
    // ========================================

    const handleEdit = async (id) => {

        try {

            const response =
                await api.get(
                    `/categories/${id}`
                );


            if (response.data.success) {

                const category =
                    response.data.data;


                setForm({

                    parent_id:
                        category.parent_id || '',

                    name:
                        category.name || '',

                    slug:
                        category.slug || '',

                    description:
                        category.description || '',

                    image:
                        category.image || '',

                    status:
                        category.status || 'active',

                    sort_order:
                        category.sort_order || 0,

                    meta_title:
                        category.meta_title || '',

                    meta_description:
                        category.meta_description || ''

                });


                setEditingId(id);

                setShowForm(true);


                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

            }

        } catch (error) {

            console.error(error);

            alert(
                'Failed to load category'
            );

        }

    };


    // ========================================
    // SAVE
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!form.name.trim()) {

            alert(
                'Please enter category name'
            );

            return;

        }


        if (!form.slug.trim()) {

            alert(
                'Please enter category slug'
            );

            return;

        }


        try {

            setSaving(true);


            const data = {

                ...form,

                parent_id:
                    form.parent_id || null,

                sort_order:
                    Number(form.sort_order) || 0

            };


            let response;


            if (editingId) {

                response =
                    await api.put(
                        `/categories/${editingId}`,
                        data
                    );

            } else {

                response =
                    await api.post(
                        '/categories',
                        data
                    );

            }


            if (response.data.success) {

                alert(
                    editingId
                        ? 'Category updated successfully'
                        : 'Category created successfully'
                );


                resetForm();

                fetchCategories();

            } else {

                alert(
                    response.data.message ||
                    'Failed to save category'
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to save category'
            );

        } finally {

            setSaving(false);

        }

    };


    // ========================================
    // DELETE
    // ========================================

    const handleDelete = async (id) => {

        if (!window.confirm(
            'Are you sure you want to delete this category?'
        )) {

            return;

        }


        try {

            const response =
                await api.delete(
                    `/categories/${id}`
                );


            if (response.data.success) {

                alert(
                    'Category deleted successfully'
                );

                fetchCategories();

            } else {

                alert(
                    response.data.message
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                'Failed to delete category'
            );

        }

    };


    // ========================================
    // FIND CATEGORY NAME
    // ========================================

    const getParentName = (parentId) => {

        if (!parentId) {
            return '—';
        }


        const parent =
            categories.find(
                category =>
                    category.id === Number(parentId)
            );


        return parent
            ? parent.name
            : '—';

    };


    // ========================================
    // RENDER
    // ========================================

    return (

        <div className="container-fluid">


            {/* HEADER */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Categories
                    </h2>

                    <p className="text-muted mb-0">
                        Manage product and content categories
                    </p>

                </div>


                {!showForm && (

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAdd}
                    >

                        <i className="bi bi-plus-lg me-2"></i>

                        Add Category

                    </button>

                )}

            </div>


            {/* FORM */}

            {showForm && (

                <div className="card shadow-sm mb-4">

                    <div className="card-header bg-white">

                        <div className="d-flex justify-content-between">

                            <h5 className="mb-0">

                                {editingId
                                    ? 'Edit Category'
                                    : 'Add Category'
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


                                {/* NAME */}

                                <div className="col-md-8 mb-3">

                                    <label className="form-label">

                                        Category Name
                                        <span className="text-danger">
                                            *
                                        </span>

                                    </label>


                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        value={form.name}
                                        onChange={handleNameChange}
                                        placeholder="Enter category name"
                                        required
                                    />

                                </div>


                                {/* STATUS */}

                                <div className="col-md-4 mb-3">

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


                                {/* SLUG */}

                                <div className="col-md-8 mb-3">

                                    <label className="form-label">
                                        Slug
                                    </label>


                                    <input
                                        type="text"
                                        name="slug"
                                        className="form-control"
                                        value={form.slug}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                {/* PARENT */}

                                <div className="col-md-4 mb-3">

                                    <label className="form-label">
                                        Parent Category
                                    </label>


                                    <select
                                        name="parent_id"
                                        className="form-select"
                                        value={form.parent_id}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            — Root Category —
                                        </option>


                                        {categories
                                            .filter(
                                                category =>
                                                    category.id !== editingId
                                            )
                                            .map(category => (

                                                <option
                                                    key={category.id}
                                                    value={category.id}
                                                >

                                                    {category.name}

                                                </option>

                                            ))}

                                    </select>

                                </div>


                                {/* DESCRIPTION */}

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Description
                                    </label>


                                    <textarea
                                        name="description"
                                        className="form-control"
                                        rows="4"
                                        value={form.description}
                                        onChange={handleChange}
                                        placeholder="Category description"
                                    />

                                </div>


                                {/* IMAGE */}

                                <div className="col-md-8 mb-3">

                                    <label className="form-label">
                                        Image URL
                                    </label>


                                    <input
                                        type="text"
                                        name="image"
                                        className="form-control"
                                        value={form.image}
                                        onChange={handleChange}
                                        placeholder="https://example.com/category.jpg"
                                    />

                                </div>


                                {/* SORT */}

                                <div className="col-md-4 mb-3">

                                    <label className="form-label">
                                        Sort Order
                                    </label>


                                    <input
                                        type="number"
                                        name="sort_order"
                                        className="form-control"
                                        value={form.sort_order}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* SEO TITLE */}

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Meta Title
                                    </label>


                                    <input
                                        type="text"
                                        name="meta_title"
                                        className="form-control"
                                        value={form.meta_title}
                                        onChange={handleChange}
                                        placeholder="SEO meta title"
                                    />

                                </div>


                                {/* SEO DESCRIPTION */}

                                <div className="col-md-12 mb-4">

                                    <label className="form-label">
                                        Meta Description
                                    </label>


                                    <textarea
                                        name="meta_description"
                                        className="form-control"
                                        rows="3"
                                        value={form.meta_description}
                                        onChange={handleChange}
                                        placeholder="SEO meta description"
                                    />

                                </div>


                                {/* BUTTONS */}

                                <div className="col-md-12">

                                    <button
                                        type="submit"
                                        className="btn btn-primary me-2"
                                        disabled={saving}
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
                                                    ? 'Update Category'
                                                    : 'Create Category'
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

                        </form>

                    </div>

                </div>

            )}


            {/* LIST */}

            <div className="card shadow-sm">

                <div className="card-header bg-white">

                    <h5 className="mb-0">
                        Category List
                    </h5>

                </div>


                <div className="card-body p-0">

                    {loading ? (

                        <div className="text-center py-5">

                            <div className="spinner-border"></div>

                            <p className="text-muted mt-2">
                                Loading categories...
                            </p>

                        </div>

                    ) : categories.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-folder-x fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No categories found
                            </h5>

                            <button
                                className="btn btn-primary"
                                onClick={handleAdd}
                            >

                                Add Category

                            </button>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">

                                    <tr>

                                        <th>
                                            ID
                                        </th>

                                        <th>
                                            Category
                                        </th>

                                        <th>
                                            Slug
                                        </th>

                                        <th>
                                            Parent
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Sort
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

                                    {categories.map(
                                        category => (

                                            <tr
                                                key={
                                                    category.id
                                                }
                                            >

                                                <td>
                                                    {
                                                        category.id
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            category.name
                                                        }
                                                    </strong>

                                                </td>


                                                <td>

                                                    <code>
                                                        {
                                                            category.slug
                                                        }
                                                    </code>

                                                </td>


                                                <td>

                                                    {
                                                        getParentName(
                                                            category.parent_id
                                                        )
                                                    }

                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            `badge ${
                                                                category.status === 'active'
                                                                    ? 'bg-success'
                                                                    : 'bg-secondary'
                                                            }`
                                                        }
                                                    >

                                                        {
                                                            category.status
                                                        }

                                                    </span>

                                                </td>


                                                <td>

                                                    {
                                                        category.sort_order
                                                    }

                                                </td>


                                                <td>

                                                    {
                                                        category.created_at
                                                            ? new Date(
                                                                category.created_at
                                                            ).toLocaleDateString()
                                                            : '-'
                                                    }

                                                </td>


                                                <td>

                                                    <div className="d-flex gap-1">

                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-primary"
                                                            onClick={() =>
                                                                handleEdit(
                                                                    category.id
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-pencil"></i>

                                                        </button>


                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    category.id
                                                                )
                                                            }
                                                        >

                                                            <i className="bi bi-trash"></i>

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}


export default CategoryList;

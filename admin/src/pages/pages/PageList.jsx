import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ReactQuill from 'react-quill-new';

import 'react-quill-new/dist/quill.snow.css';

import api from '../../services/api';

function PageList() {

    const [pages, setPages] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [saving, setSaving] = useState(false);

    const [uploadingImage, setUploadingImage] = useState(false);

    const [form, setForm] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: '',
        status: 'draft'
    });

    // -----------------------------------
    // ReactQuill configuration
    // -----------------------------------

    const modules = {
        toolbar: [
            [{ header: [1, 2, 3, 4, 5, 6, false] }],

            ['bold', 'italic', 'underline', 'strike'],

            [{ color: [] }, { background: [] }],

            [{ align: [] }],

            [{ list: 'ordered' }, { list: 'bullet' }],

            [{ indent: '-1' }, { indent: '+1' }],

            ['blockquote', 'code-block'],

            ['link', 'image'],

            ['clean']
        ]
    };

    const formats = [
        'header',
        'bold',
        'italic',
        'underline',
        'strike',
        'color',
        'background',
        'align',
        'list',
        'bullet',
        'indent',
        'blockquote',
        'code-block',
        'link',
        'image'
    ];

    // -----------------------------------
    // Load pages
    // -----------------------------------

    const fetchPages = async () => {

        try {

            setLoading(true);

            const response = await api.get('/pages');

            if (response.data.success) {

                setPages(response.data.data || []);

            } else {

                alert(response.data.message || 'Failed to load pages');

            }

        } catch (error) {

            console.error('Fetch pages error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to load pages'
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchPages();

    }, []);

    // -----------------------------------
    // Generate slug
    // -----------------------------------

    const generateSlug = (title) => {

        return title
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');

    };

    // -----------------------------------
    // Handle input
    // -----------------------------------

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };

    // -----------------------------------
    // Title change
    // -----------------------------------

    const handleTitleChange = (e) => {

        const title = e.target.value;

        setForm(prev => ({
            ...prev,
            title,
            slug: editingId
                ? prev.slug
                : generateSlug(title)
        }));

    };

    // -----------------------------------
    // Reset form
    // -----------------------------------

    const resetForm = () => {

        setForm({
            title: '',
            slug: '',
            excerpt: '',
            content: '',
            featured_image: '',
            status: 'draft'
        });

        setEditingId(null);

        setShowForm(false);

    };

    // -----------------------------------
    // Add page
    // -----------------------------------

    const handleAdd = () => {

        setForm({
            title: '',
            slug: '',
            excerpt: '',
            content: '',
            featured_image: '',
            status: 'draft'
        });

        setEditingId(null);

        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    };

    // -----------------------------------
    // Edit page
    // -----------------------------------

    const handleEdit = async (id) => {

        try {

            const response = await api.get(`/pages/${id}`);

            if (response.data.success) {

                const page = response.data.data;

                setForm({
                    title: page.title || '',
                    slug: page.slug || '',
                    excerpt: page.excerpt || '',
                    content: page.content || '',
                    featured_image: page.featured_image || '',
                    status: page.status || 'draft'
                });

                setEditingId(id);

                setShowForm(true);

                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });

            }

        } catch (error) {

            console.error('Get page error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to load page'
            );

        }

    };

    // -----------------------------------
    // Upload featured image
    // -----------------------------------

    const handleImageUpload = async (e) => {

        const file = e.target.files[0];

        if (!file) {
            return;
        }

        // Validate file type

        if (!file.type.startsWith('image/')) {

            alert('Please select an image file.');

            e.target.value = '';

            return;
        }

        // Validate file size - 5MB

        if (file.size > 5 * 1024 * 1024) {

            alert('Image size must be less than 5MB.');

            e.target.value = '';

            return;
        }

        const formData = new FormData();

        formData.append('image', file);

        try {

            setUploadingImage(true);

            const response = await api.post(
                '/pages/upload-image',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            if (response.data.success) {

                setForm(prev => ({
                    ...prev,
                    featured_image: response.data.url
                }));

            } else {

                alert(
                    response.data.message ||
                    'Image upload failed'
                );

            }

        } catch (error) {

            console.error('Image upload error:', error);

            alert(
                error.response?.data?.message ||
                'Image upload failed'
            );

        } finally {

            setUploadingImage(false);

            e.target.value = '';

        }

    };

    // -----------------------------------
    // Remove image
    // -----------------------------------

    const removeImage = () => {

        setForm(prev => ({
            ...prev,
            featured_image: ''
        }));

    };

    // -----------------------------------
    // Save page
    // -----------------------------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.title.trim()) {

            alert('Please enter page title.');

            return;
        }

        if (!form.slug.trim()) {

            alert('Please enter page slug.');

            return;
        }

        try {

            setSaving(true);

            let response;

            if (editingId) {

                response = await api.put(
                    `/pages/${editingId}`,
                    form
                );

            } else {

                response = await api.post(
                    '/pages',
                    form
                );

            }

            if (response.data.success) {

                alert(
                    editingId
                        ? 'Page updated successfully.'
                        : 'Page created successfully.'
                );

                resetForm();

                fetchPages();

            } else {

                alert(
                    response.data.message ||
                    'Failed to save page'
                );

            }

        } catch (error) {

            console.error('Save page error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to save page'
            );

        } finally {

            setSaving(false);

        }

    };

    // -----------------------------------
    // Delete page
    // -----------------------------------

    const handleDelete = async (id) => {

        if (!window.confirm(
            'Are you sure you want to delete this page?'
        )) {
            return;
        }

        try {

            const response = await api.delete(
                `/pages/${id}`
            );

            if (response.data.success) {

                alert('Page deleted successfully.');

                fetchPages();

            } else {

                alert(
                    response.data.message ||
                    'Failed to delete page'
                );

            }

        } catch (error) {

            console.error('Delete page error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to delete page'
            );

        }

    };

    // -----------------------------------
    // Strip HTML
    // -----------------------------------

    const stripHtml = (html) => {

        if (!html) {
            return '';
        }

        const div = document.createElement('div');

        div.innerHTML = html;

        return div.textContent ||
            div.innerText ||
            '';

    };

    // -----------------------------------
    // Render
    // -----------------------------------

    return (

        <div className="container-fluid">

            {/* -------------------------------- */}
            {/* Header */}
            {/* -------------------------------- */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="mb-1">
                        Pages
                    </h2>

                    <p className="text-muted mb-0">
                        Manage website pages
                    </p>

                </div>

                {!showForm && (

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAdd}
                    >

                        <i className="bi bi-plus-lg me-2"></i>

                        Add Page

                    </button>

                )}

            </div>


            {/* -------------------------------- */}
            {/* Add/Edit Form */}
            {/* -------------------------------- */}

            {showForm && (

                <div className="card shadow-sm mb-4">

                    <div className="card-header bg-white">

                        <div className="d-flex justify-content-between align-items-center">

                            <h5 className="mb-0">

                                {editingId
                                    ? 'Edit Page'
                                    : 'Add New Page'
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

                        <form onSubmit={handleSubmit}>

                            <div className="row">

                                {/* Title */}

                                <div className="col-md-8 mb-3">

                                    <label className="form-label">
                                        Title
                                        <span className="text-danger">
                                            *
                                        </span>
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        className="form-control"
                                        value={form.title}
                                        onChange={handleTitleChange}
                                        placeholder="Enter page title"
                                        required
                                    />

                                </div>


                                {/* Status */}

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

                                        <option value="draft">
                                            Draft
                                        </option>

                                        <option value="published">
                                            Published
                                        </option>

                                    </select>

                                </div>


                                {/* Slug */}

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Slug
                                        <span className="text-danger">
                                            *
                                        </span>
                                    </label>

                                    <input
                                        type="text"
                                        name="slug"
                                        className="form-control"
                                        value={form.slug}
                                        onChange={handleChange}
                                        placeholder="page-slug"
                                        required
                                    />

                                    <small className="text-muted">
                                        Example: about-us
                                    </small>

                                </div>


                                {/* Excerpt */}

                                <div className="col-md-12 mb-3">

                                    <label className="form-label">
                                        Excerpt
                                    </label>

                                    <textarea
                                        name="excerpt"
                                        className="form-control"
                                        rows="3"
                                        value={form.excerpt}
                                        onChange={handleChange}
                                        placeholder="Short description..."
                                    />

                                </div>


                                {/* Featured Image */}

                                <div className="col-md-12 mb-4">

                                    <label className="form-label">
                                        Featured Image
                                    </label>

                                    <div className="border rounded p-3">

                                        {form.featured_image ? (

                                            <div className="position-relative d-inline-block">

                                                <img
                                                    src={form.featured_image}
                                                    alt="Featured"
                                                    className="img-thumbnail"
                                                    style={{
                                                        width: '300px',
                                                        height: '200px',
                                                        objectFit: 'cover'
                                                    }}
                                                />

                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm position-absolute top-0 end-0"
                                                    onClick={removeImage}
                                                    style={{
                                                        margin: '5px'
                                                    }}
                                                >

                                                    <i className="bi bi-trash"></i>

                                                </button>

                                            </div>

                                        ) : (

                                            <div>

                                                <input
                                                    type="file"
                                                    className="form-control"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    disabled={uploadingImage}
                                                />

                                                {uploadingImage && (

                                                    <div className="mt-2">

                                                        <div
                                                            className="spinner-border spinner-border-sm me-2"
                                                            role="status"
                                                        ></div>

                                                        Uploading image...

                                                    </div>

                                                )}

                                                <small className="text-muted d-block mt-2">
                                                    JPG, JPEG, PNG, WEBP. Maximum 5MB.
                                                </small>

                                            </div>

                                        )}

                                    </div>

                                </div>


                                {/* Content Editor */}

                                <div className="col-md-12 mb-4">

                                    <label className="form-label">
                                        Content
                                    </label>

                                    <div className="page-editor">

                                        <ReactQuill
                                            theme="snow"
                                            value={form.content}
                                            onChange={(value) =>
                                                setForm(prev => ({
                                                    ...prev,
                                                    content: value
                                                }))
                                            }
                                            modules={modules}
                                            formats={formats}
                                        />

                                    </div>

                                </div>


                                <div className="card mb-4">

                                    <div className="card-header">
                                        <strong>
                                            Page Layout
                                        </strong>
                                    </div>

                                    <div className="card-body">

                                        <p className="text-muted small mb-3">
                                            Select the layout that will be used when
                                            displaying this page on the website.
                                        </p>

                                    

                                            <div className="row g-3">
                                            {/* =============================================
                                                FULL WIDTH
                                            ============================================= */}

                                            <div className="col-md-6 col-xl-4">

                                                <div
                                                    className={`layout-option ${
                                                        form.layout === 'full_width'
                                                            ? 'selected'
                                                            : ''
                                                    }`}
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            layout: 'full_width'
                                                        })
                                                    }
                                                >

                                                    <div className="layout-image-wrapper">

                                                        <img
                                                            src="/layouts/layouttwo.jpg"
                                                            alt="Full Width Layout"
                                                            className="layout-image"
                                                        />

                                                        {form.layout ===
                                                            'full_width' && (
                                                            <div className="layout-selected">
                                                                <i className="bi bi-check-circle-fill"></i>
                                                            </div>
                                                        )}

                                                    </div>

                                                    <div className="layout-name">
                                                        Full Width
                                                    </div>

                                                    <div className="layout-description">
                                                        Full width content without sidebar
                                                    </div>

                                                </div>

                                            </div>


                                            {/* =============================================
                                                LEFT SIDEBAR
                                            ============================================= */}

                                            <div className="col-md-6 col-xl-4">

                                                <div
                                                    className={`layout-option ${
                                                        form.layout === 'sidebar_left'
                                                            ? 'selected'
                                                            : ''
                                                    }`}
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            layout: 'sidebar_left'
                                                        })
                                                    }
                                                >

                                                    <div className="layout-image-wrapper">

                                                        <img
                                                            src="/layouts/layoutthree.jpg"
                                                            alt="Left Sidebar Layout"
                                                            className="layout-image"
                                                        />

                                                        {form.layout ===
                                                            'sidebar_left' && (
                                                            <div className="layout-selected">
                                                                <i className="bi bi-check-circle-fill"></i>
                                                            </div>
                                                        )}

                                                    </div>

                                                    <div className="layout-name">
                                                        Left Sidebar
                                                    </div>

                                                    <div className="layout-description">
                                                        Sidebar on the left
                                                    </div>

                                                </div>

                                            </div>


                                            {/* =============================================
                                                RIGHT SIDEBAR
                                            ============================================= */}

                                            <div className="col-md-6 col-xl-4">

                                                <div
                                                    className={`layout-option ${
                                                        form.layout === 'sidebar_right'
                                                            ? 'selected'
                                                            : ''
                                                    }`}
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            layout: 'sidebar_right'
                                                        })
                                                    }
                                                >

                                                    <div className="layout-image-wrapper">

                                                        <img
                                                            src="/layouts/layoutfour.jpg"
                                                            alt="Right Sidebar Layout"
                                                            className="layout-image"
                                                        />

                                                        {form.layout ===
                                                            'sidebar_right' && (
                                                            <div className="layout-selected">
                                                                <i className="bi bi-check-circle-fill"></i>
                                                            </div>
                                                        )}

                                                    </div>

                                                    <div className="layout-name">
                                                        Right Sidebar
                                                    </div>

                                                    <div className="layout-description">
                                                        Sidebar on the right
                                                    </div>

                                                </div>

                                            </div>


                                            {/* =============================================
                                                LANDING PAGE
                                            ============================================= */}

                                            <div className="col-md-6 col-xl-4">

                                                <div
                                                    className={`layout-option ${
                                                        form.layout === 'landing'
                                                            ? 'selected'
                                                            : ''
                                                    }`}
                                                    onClick={() =>
                                                        setForm({
                                                            ...form,
                                                            layout: 'landing'
                                                        })
                                                    }
                                                >

                                                    <div className="layout-image-wrapper">

                                                        <img
                                                            src="/layouts/layoutone.jpg"
                                                            alt="Landing Page Layout"
                                                            className="layout-image"
                                                        />

                                                        {form.layout ===
                                                            'landing' && (
                                                            <div className="layout-selected">
                                                                <i className="bi bi-check-circle-fill"></i>
                                                            </div>
                                                        )}

                                                    </div>

                                                    <div className="layout-name">
                                                        Landing Page
                                                    </div>

                                                    <div className="layout-description">
                                                        Hero and full-width sections
                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>
                                        <style>{`

                                        .layout-option {
                                        position: relative;
                                        border: 2px solid #dee2e6;
                                        border-radius: 8px;
                                        padding: 8px;
                                        background: #fff;
                                        cursor: pointer;
                                        transition: all 0.2s ease;
                                        height: 100%;
                                        }

                                        .layout-option:hover {
                                        border-color: #0d6efd;
                                        box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
                                        }

                                        .layout-option.selected {
                                        border-color: #0d6efd;
                                        box-shadow: 0 0 0 2px rgba(13, 110, 253, 0.15);
                                        }

                                        .layout-image-wrapper {
                                        position: relative;
                                        width: 100%;
                                        overflow: hidden;
                                        border-radius: 5px;
                                        background: #f8f9fa;
                                        }

                                        .layout-image {
                                        display: block;
                                        width: 100%;
                                        height: 160px;
                                        object-fit: contain;
                                        }

                                        .layout-selected {
                                        position: absolute;
                                        top: 8px;
                                        right: 8px;
                                        color: #0d6efd;
                                        background: #fff;
                                        border-radius: 50%;
                                        width: 28px;
                                        height: 28px;
                                        display: flex;
                                        align-items: center;
                                        justify-content: center;
                                        font-size: 22px;
                                        }

                                        .layout-name {
                                        font-weight: 600;
                                        margin-top: 10px;
                                        }

                                        .layout-description {
                                        font-size: 13px;
                                        color: #6c757d;
                                        margin-top: 3px;
                                        }

                                        `}</style>                   

                                {/* Buttons */}

                                <div className="col-md-12">

                                    <div className="d-flex gap-2">

                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={
                                                saving ||
                                                uploadingImage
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
                                                        ? 'Update Page'
                                                        : 'Create Page'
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


            {/* -------------------------------- */}
            {/* Page List */}
            {/* -------------------------------- */}

            <div className="card shadow-sm">

                <div className="card-header bg-white">

                    <h5 className="mb-0">
                        Page List
                    </h5>

                </div>


                <div className="card-body p-0">

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border"
                                role="status"
                            ></div>

                            <p className="mt-2 text-muted">
                                Loading pages...
                            </p>

                        </div>

                    ) : pages.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-file-earmark-x fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No pages found
                            </h5>

                            <button
                                className="btn btn-primary mt-2"
                                onClick={handleAdd}
                            >

                                Add First Page

                            </button>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-hover align-middle mb-0">

                                <thead className="table-light">

                                    <tr>

                                        <th style={{ width: '70px' }}>
                                            ID
                                        </th>

                                        <th style={{ width: '100px' }}>
                                            Image
                                        </th>

                                        <th>
                                            Title
                                        </th>

                                        <th>
                                            Slug
                                        </th>

                                        <th>
                                            Excerpt
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Created
                                        </th>

                                        <th style={{ width: '150px' }}>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {pages.map((page) => (

                                        <tr key={page.id}>

                                            <td>
                                                {page.id}
                                            </td>


                                            <td>

                                                {page.featured_image ? (

                                                    <img
                                                        src={page.featured_image}
                                                        alt={page.title}
                                                        style={{
                                                            width: '70px',
                                                            height: '50px',
                                                            objectFit: 'cover'
                                                        }}
                                                        className="rounded"
                                                    />

                                                ) : (

                                                    <div
                                                        className="bg-light rounded d-flex align-items-center justify-content-center"
                                                        style={{
                                                            width: '70px',
                                                            height: '50px'
                                                        }}
                                                    >

                                                        <i className="bi bi-image text-muted"></i>

                                                    </div>

                                                )}

                                            </td>


                                            <td>

                                                <strong>
                                                    {page.title}
                                                </strong>

                                            </td>


                                            <td>

                                                <code>
                                                    {page.slug}
                                                </code>

                                            </td>


                                            <td>

                                                <span
                                                    className="text-muted"
                                                    style={{
                                                        display: 'inline-block',
                                                        maxWidth: '250px'
                                                    }}
                                                >

                                                    {stripHtml(
                                                        page.excerpt
                                                    ).substring(0, 100)}

                                                    {stripHtml(
                                                        page.excerpt
                                                    ).length > 100
                                                        ? '...'
                                                        : ''
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                <span
                                                    className={
                                                        `badge ${
                                                            page.status === 'published'
                                                                ? 'bg-success'
                                                                : 'bg-secondary'
                                                        }`
                                                    }
                                                >

                                                    {page.status}

                                                </span>

                                            </td>


                                            <td>

                                                {page.created_at
                                                    ? new Date(
                                                        page.created_at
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
                                                            handleEdit(page.id)
                                                        }
                                                        title="Edit"
                                                    >

                                                        <i className="bi bi-pencil"></i>

                                                    </button>


                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            handleDelete(page.id)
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

export default PageList;
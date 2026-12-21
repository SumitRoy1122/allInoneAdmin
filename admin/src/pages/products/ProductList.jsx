import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(false);

    // Filter form
    const [filters, setFilters] = useState({
        search: '',
        category_id: '',
        status: '',
        stock_status: '',
        min_price: '',
        max_price: '',
        date_from: '',
        date_to: '',
        sort_by: 'created_at',
        sort_order: 'DESC'
    });

    // Applied filters
    const [appliedFilters, setAppliedFilters] = useState(filters);

    // Pagination
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [appliedFilters, page]);

    /*
    |--------------------------------------------------------------------------
    | Fetch Categories
    |--------------------------------------------------------------------------
    */

  const fetchCategories = async () => {
    try {
        const response = await api.get('/categories');

        console.log('CATEGORY API RESPONSE:', response.data);

        let categoryList = [];

        // Format:
        // { success: true, categories: [...] }
        if (Array.isArray(response.data?.categories)) {
            categoryList = response.data.categories;
        }

        // Format:
        // { success: true, data: [...] }
        else if (Array.isArray(response.data?.data)) {
            categoryList = response.data.data;
        }

        // Format:
        // [...]
        else if (Array.isArray(response.data)) {
            categoryList = response.data;
        }

        console.log('CATEGORY LIST:', categoryList);

        setCategories(categoryList);

    } catch (error) {
        console.error('Fetch Categories Error:', error);
        console.error(
            'Server Response:',
            error.response?.data
        );

        setCategories([]);
    }
};

    /*
    |--------------------------------------------------------------------------
    | Fetch Products
    |--------------------------------------------------------------------------
    */

    const fetchProducts = async () => {
    try {
        setLoading(true);

        const params = {
            page,
            limit,

            search: appliedFilters.search || '',
            category_id: appliedFilters.category_id || '',
            status: appliedFilters.status || '',
            stock_status: appliedFilters.stock_status || '',

            min_price: appliedFilters.min_price || '',
            max_price: appliedFilters.max_price || '',

            date_from: appliedFilters.date_from || '',
            date_to: appliedFilters.date_to || '',

            sort_by: appliedFilters.sort_by || 'created_at',
            sort_order: appliedFilters.sort_order || 'DESC'
        };

        console.log('FILTER REQUEST:', params);

        const response = await api.get('/products', {
            params
        });

        console.log(
            'FILTERED PRODUCT RESPONSE:',
            response.data
        );

        const productList =
            Array.isArray(response.data?.products)
                ? response.data.products
                : Array.isArray(response.data?.data)
                    ? response.data.data
                    : Array.isArray(response.data)
                        ? response.data
                        : [];

        setProducts(productList);

        setTotal(
            Number(
                response.data?.total ??
                response.data?.pagination?.total ??
                productList.length
            )
        );

    } catch (error) {
        console.error('Product Filter Error:', error);
        console.error(
            'Server:',
            error.response?.data
        );

        setProducts([]);
        setTotal(0);

    } finally {
        setLoading(false);
    }
};

    /*
    |--------------------------------------------------------------------------
    | Filter Change
    |--------------------------------------------------------------------------
    */

    const handleFilterChange = (e) => {
        const {
            name,
            value
        } = e.target;

        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    /*
    |--------------------------------------------------------------------------
    | Apply Filters
    |--------------------------------------------------------------------------
    */

    const handleApplyFilters = (e) => {
    e.preventDefault();

    console.log('FILTER FORM:', filters);

    setPage(1);

    setAppliedFilters({
        ...filters
    });
};


    

    /*
    |--------------------------------------------------------------------------
    | Reset Filters
    |--------------------------------------------------------------------------
    */

    const handleResetFilters = () => {
        const defaultFilters = {
            search: '',
            category_id: '',
            status: '',
            stock_status: '',
            min_price: '',
            max_price: '',
            date_from: '',
            date_to: '',
            sort_by: 'created_at',
            sort_order: 'DESC'
        };

        setFilters(defaultFilters);
        setAppliedFilters(defaultFilters);
        setPage(1);
    };

    /*
    |--------------------------------------------------------------------------
    | Delete Product
    |--------------------------------------------------------------------------
    */

    const handleDelete = async (id) => {
        if (!window.confirm(
            'Are you sure you want to delete this product?'
        )) {
            return;
        }

        try {
            await api.delete(`/products/${id}`);

            fetchProducts();

        } catch (error) {
            console.error('Delete Product Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to delete product.'
            );
        }
    };

    /*
    |--------------------------------------------------------------------------
    | Format Price
    |--------------------------------------------------------------------------
    */

    const formatPrice = (price) => {
        if (price === null || price === undefined) {
            return '₹0.00';
        }

        return `₹${Number(price).toFixed(2)}`;
    };

    /*
    |--------------------------------------------------------------------------
    | Product Image
    |--------------------------------------------------------------------------
    */

    const getImageUrl = (image) => {
    if (!image) {
        return '/placeholder.png';
    }

    const imageUrl = String(image).trim();

    // Already a complete URL
    if (
        imageUrl.startsWith('http://') ||
        imageUrl.startsWith('https://') ||
        imageUrl.startsWith('data:')
    ) {
        return imageUrl;
    }

    // Relative upload path
    if (imageUrl.startsWith('/')) {
        return `http://localhost:3000${imageUrl}`;
    }

    return `http://localhost:3000/${imageUrl}`;
};

    /*
    |--------------------------------------------------------------------------
    | Pagination
    |--------------------------------------------------------------------------
    */

    const totalPages = Math.ceil(total / limit);

    return (
        <div className="container-fluid">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="mb-1">
                        Products
                    </h2>

                    <div className="text-muted">
                        Manage your products
                    </div>
                </div>

                <Link
                    to="/admin/products/create"
                    className="btn btn-primary"
                >
                    <i className="bi bi-plus-lg me-1"></i>
                    Add Product
                </Link>

            </div>


            {/* ======================================================
                FILTER FORM
            ====================================================== */}

            <div className="card shadow-sm mb-4">

                <div className="card-header bg-white">

                    <div className="d-flex justify-content-between align-items-center">

                        <h5 className="mb-0">
                            <i className="bi bi-funnel me-2"></i>
                            Filter Products
                        </h5>

                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={handleResetFilters}
                        >
                            <i className="bi bi-arrow-counterclockwise me-1"></i>
                            Reset
                        </button>

                    </div>

                </div>


                <div className="card-body">

                    <form onSubmit={handleApplyFilters}>

                        <div className="row g-3">

                            {/* Search */}
                            <div className="col-md-4">

                                <label className="form-label">
                                    Search
                                </label>

                                <div className="input-group">

                                    <span className="input-group-text">
                                        <i className="bi bi-search"></i>
                                    </span>

                                    <input
                                        type="text"
                                        name="search"
                                        value={filters.search}
                                        onChange={handleFilterChange}
                                        className="form-control"
                                        placeholder="Product name, SKU..."
                                    />

                                </div>

                            </div>


                            {/* Category */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Category
                                </label>

                                    <select
        name="category_id"
        value={filters.category_id}
        onChange={handleFilterChange}
        className="form-select"
    >
        <option value="">
            All Categories
        </option>

        {categories.map((category) => (
            <option
                key={category.id}
                value={category.id}
            >
                {category.name}
            </option>
        ))}
    </select>

                            </div>


                            {/* Status */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={filters.status}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >
                                    <option value="">
                                        All Status
                                    </option>

                                    <option value="active">
                                        Active
                                    </option>

                                    <option value="inactive">
                                        Inactive
                                    </option>

                                    <option value="draft">
                                        Draft
                                    </option>

                                    <option value="published">
                                        Published
                                    </option>

                                </select>

                            </div>


                            {/* Stock */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Stock
                                </label>

                                <select
                                    name="stock_status"
                                    value={filters.stock_status}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >
                                    <option value="">
                                        All Stock
                                    </option>

                                    <option value="in_stock">
                                        In Stock
                                    </option>

                                    <option value="out_of_stock">
                                        Out of Stock
                                    </option>

                                    <option value="low_stock">
                                        Low Stock
                                    </option>

                                </select>

                            </div>


                            {/* Sort */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Sort By
                                </label>

                                <select
                                    name="sort_by"
                                    value={filters.sort_by}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >

                                    <option value="created_at">
                                        Date
                                    </option>

                                    <option value="name">
                                        Name
                                    </option>

                                    <option value="price">
                                        Price
                                    </option>

                                    <option value="stock">
                                        Stock
                                    </option>

                                </select>

                            </div>


                            {/* Minimum Price */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Min Price
                                </label>

                                <div className="input-group">

                                    <span className="input-group-text">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        name="min_price"
                                        value={filters.min_price}
                                        onChange={handleFilterChange}
                                        className="form-control"
                                        min="0"
                                        placeholder="0"
                                    />

                                </div>

                            </div>


                            {/* Maximum Price */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Max Price
                                </label>

                                <div className="input-group">

                                    <span className="input-group-text">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        name="max_price"
                                        value={filters.max_price}
                                        onChange={handleFilterChange}
                                        className="form-control"
                                        min="0"
                                        placeholder="10000"
                                    />

                                </div>

                            </div>


                            {/* Date From */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Date From
                                </label>

                                <input
                                    type="date"
                                    name="date_from"
                                    value={filters.date_from}
                                    onChange={handleFilterChange}
                                    className="form-control"
                                />

                            </div>


                            {/* Date To */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Date To
                                </label>

                                <input
                                    type="date"
                                    name="date_to"
                                    value={filters.date_to}
                                    onChange={handleFilterChange}
                                    className="form-control"
                                />

                            </div>


                            {/* Sort Order */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Order
                                </label>

                                <select
                                    name="sort_order"
                                    value={filters.sort_order}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >

                                    <option value="DESC">
                                        Descending
                                    </option>

                                    <option value="ASC">
                                        Ascending
                                    </option>

                                </select>

                            </div>


                            {/* Apply */}
                            <div className="col-md-2 d-flex align-items-end">

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    <i className="bi bi-funnel me-1"></i>
                                    Apply Filters
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>


            {/* ======================================================
                PRODUCT TABLE
            ====================================================== */}

            <div className="card shadow-sm">

                <div className="card-header bg-white">

                    <div className="d-flex justify-content-between align-items-center">

                        <h5 className="mb-0">
                            Product List
                        </h5>

                        <span className="text-muted">
                            {total} product(s)
                        </span>

                    </div>

                </div>


                <div className="card-body p-0">

                    {loading ? (

                        <div className="text-center py-5">

                            <div
                                className="spinner-border text-primary"
                                role="status"
                            >
                            </div>

                            <div className="mt-2">
                                Loading products...
                            </div>

                        </div>

                    ) : products.length === 0 ? (

                        <div className="text-center py-5">

                            <i className="bi bi-box-seam fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No products found
                            </h5>

                            <p className="text-muted">
                                Try changing your filters.
                            </p>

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
                                            Image
                                        </th>

                                        <th>
                                            Product
                                        </th>

                                        <th>
                                            SKU
                                        </th>

                                        <th>
                                            Category
                                        </th>

                                        <th>
                                            Price
                                        </th>

                                        <th>
                                            Stock
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Date
                                        </th>

                                        <th>
                                            Action
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {products.map((product, index) => (

                                        <tr key={product.id}>

                                            <td>
                                                {(page - 1) * limit +
                                                    index +
                                                    1}
                                            </td>


                                            <td>
    {product.featured_image ? (
        <img
            src={getImageUrl(product.featured_image)}
            alt={product.name}
            style={{
                width: '70px',
                height: '70px',
                objectFit: 'cover',
                borderRadius: '6px',
                border: '1px solid #ddd'
            }}
            onError={(e) => {
                e.currentTarget.src = '/placeholder.png';
            }}
        />
    ) : (
        <div
            style={{
                width: '70px',
                height: '70px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f1f1f1',
                borderRadius: '6px',
                fontSize: '12px'
            }}
        >
            No Image
        </div>
    )}
</td>


                                            <td>

                                                <div className="fw-semibold">
                                                    {product.name}
                                                </div>

                                                {product.slug && (
                                                    <small className="text-muted">
                                                        {product.slug}
                                                    </small>
                                                )}

                                            </td>


                                            <td>
                                                {product.sku || '-'}
                                            </td>


                                            <td>
                                                {product.category_name || '-'}
                                            </td>


                                            <td>
                                                {formatPrice(
                                                    product.price
                                                )}
                                            </td>


                                            <td>

                                                {Number(product.stock) <= 0 ? (

                                                    <span className="badge bg-danger">
                                                        Out of Stock
                                                    </span>

                                                ) : Number(product.stock) <= 5 ? (

                                                    <span className="badge bg-warning text-dark">
                                                        Low Stock (
                                                        {product.stock}
                                                        )
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-success">
                                                        {product.stock}
                                                    </span>

                                                )}

                                            </td>


                                            <td>

                                                {product.status ===
                                                'active' ? (

                                                    <span className="badge bg-success">
                                                        Active
                                                    </span>

                                                ) : product.status ===
                                                'published' ? (

                                                    <span className="badge bg-success">
                                                        Published
                                                    </span>

                                                ) : (

                                                    <span className="badge bg-secondary">
                                                        {product.status ||
                                                            'Inactive'}
                                                    </span>

                                                )}

                                            </td>


                                            <td>
                                                {product.created_at
                                                    ? new Date(
                                                        product.created_at
                                                    ).toLocaleDateString()
                                                    : '-'}
                                            </td>


                                            <td>

                                                <div className="btn-group">

                                                    <Link
                                                        to={`/admin/products/edit/${product.id}`}
                                                        className="btn btn-sm btn-outline-primary"
                                                        title="Edit"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Delete"
                                                        onClick={() =>
                                                            handleDelete(
                                                                product.id
                                                            )
                                                        }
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


                {/* Pagination */}

                {totalPages > 1 && (

                    <div className="card-footer bg-white">

                        <div className="d-flex justify-content-between align-items-center">

                            <div className="text-muted small">
                                Page {page} of {totalPages}
                            </div>

                            <div className="btn-group">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    disabled={page === 1}
                                    onClick={() =>
                                        setPage(prev =>
                                            Math.max(1, prev - 1)
                                        )
                                    }
                                >
                                    <i className="bi bi-chevron-left"></i>
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    disabled={page >= totalPages}
                                    onClick={() =>
                                        setPage(prev =>
                                            Math.min(
                                                totalPages,
                                                prev + 1
                                            )
                                        )
                                    }
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
};

export default ProductList;


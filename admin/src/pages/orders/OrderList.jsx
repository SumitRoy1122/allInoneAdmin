import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const OrderList = () => {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);

    const [filters, setFilters] = useState({
        search: '',
        order_status: '',
        payment_status: '',
        date_from: '',
        date_to: '',
        sort_by: 'created_at',
        sort_order: 'DESC'
    });

    const [appliedFilters, setAppliedFilters] = useState(filters);

    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    const totalPages = Math.ceil(total / limit);

    // ==========================================
    // Fetch Orders
    // ==========================================
    const fetchOrders = async () => {
        try {
            setLoading(true);

            const params = {
                page,
                limit,
                search: appliedFilters.search || '',
                order_status: appliedFilters.order_status || '',
                payment_status: appliedFilters.payment_status || '',
                date_from: appliedFilters.date_from || '',
                date_to: appliedFilters.date_to || '',
                sort_by: appliedFilters.sort_by || 'created_at',
                sort_order: appliedFilters.sort_order || 'DESC'
            };

            console.log('ORDER FILTER REQUEST:', params);

            const response = await api.get('/orders', {
                params
            });

            console.log('ORDER RESPONSE:', response.data);

            const orderList =
                Array.isArray(response.data?.orders)
                    ? response.data.orders
                    : Array.isArray(response.data?.data)
                        ? response.data.data
                        : Array.isArray(response.data)
                            ? response.data
                            : [];

            setOrders(orderList);

            setTotal(
                Number(
                    response.data?.total ??
                    response.data?.pagination?.total ??
                    orderList.length
                )
            );

        } catch (error) {
            console.error('Order Fetch Error:', error);
            console.error('Server Response:', error.response?.data);

            setOrders([]);
            setTotal(0);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [appliedFilters, page]);

    // ==========================================
    // Filter Change
    // ==========================================
    const handleFilterChange = (e) => {
        const { name, value } = e.target;

        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // ==========================================
    // Apply Filters
    // ==========================================
    const handleApplyFilters = (e) => {
        e.preventDefault();

        setPage(1);
        setAppliedFilters({
            ...filters
        });
    };

    // ==========================================
    // Reset Filters
    // ==========================================
    const handleResetFilters = () => {
        const resetFilters = {
            search: '',
            order_status: '',
            payment_status: '',
            date_from: '',
            date_to: '',
            sort_by: 'created_at',
            sort_order: 'DESC'
        };

        setFilters(resetFilters);
        setAppliedFilters(resetFilters);
        setPage(1);
    };

    // ==========================================
    // Delete Order
    // ==========================================
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this order?')) {
            return;
        }

        try {
            await api.delete(`/orders/${id}`);

            alert('Order deleted successfully.');

            fetchOrders();

        } catch (error) {
            console.error('Delete Order Error:', error);

            alert(
                error.response?.data?.message ||
                'Failed to delete order.'
            );
        }
    };

    // ==========================================
    // Status Badge
    // ==========================================
    const getOrderStatusBadge = (status) => {
        switch (status) {
            case 'pending':
                return (
                    <span className="badge bg-warning text-dark">
                        Pending
                    </span>
                );

            case 'processing':
                return (
                    <span className="badge bg-info">
                        Processing
                    </span>
                );

            case 'shipped':
                return (
                    <span className="badge bg-primary">
                        Shipped
                    </span>
                );

            case 'delivered':
                return (
                    <span className="badge bg-success">
                        Delivered
                    </span>
                );

            case 'cancelled':
                return (
                    <span className="badge bg-danger">
                        Cancelled
                    </span>
                );

            case 'refunded':
                return (
                    <span className="badge bg-secondary">
                        Refunded
                    </span>
                );

            default:
                return (
                    <span className="badge bg-secondary">
                        {status || 'Unknown'}
                    </span>
                );
        }
    };

    // ==========================================
    // Payment Status Badge
    // ==========================================
    const getPaymentStatusBadge = (status) => {
        switch (status) {
            case 'paid':
                return (
                    <span className="badge bg-success">
                        Paid
                    </span>
                );

            case 'pending':
                return (
                    <span className="badge bg-warning text-dark">
                        Pending
                    </span>
                );

            case 'failed':
                return (
                    <span className="badge bg-danger">
                        Failed
                    </span>
                );

            case 'refunded':
                return (
                    <span className="badge bg-secondary">
                        Refunded
                    </span>
                );

            default:
                return (
                    <span className="badge bg-secondary">
                        {status || 'Unknown'}
                    </span>
                );
        }
    };

    // ==========================================
    // Format Amount
    // ==========================================
    const formatAmount = (amount) => {
        return `₹${Number(amount || 0).toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;
    };

    // ==========================================
    // Format Date
    // ==========================================
    const formatDate = (date) => {
        if (!date) return '-';

        return new Date(date).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    };

    return (
        <div className="container-fluid">

            {/* ==================================
                Header
            ================================== */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="mb-1">
                        Orders
                    </h2>

                    <p className="text-muted mb-0">
                        Manage customer orders
                    </p>
                </div>

                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate('/admin/orders/create')}
                >
                    <i className="bi bi-plus-lg me-1"></i>
                    Create Order
                </button>

            </div>

            {/* ==================================
                Filters
            ================================== */}
            <div className="card shadow-sm mb-4">

                <div className="card-header">
                    <strong>
                        <i className="bi bi-funnel me-2"></i>
                        Filter Orders
                    </strong>
                </div>

                <div className="card-body">

                    <form onSubmit={handleApplyFilters}>

                        <div className="row g-3">

                            {/* Search */}
                            <div className="col-md-3">

                                <label className="form-label">
                                    Search
                                </label>

                                <input
                                    type="text"
                                    name="search"
                                    value={filters.search}
                                    onChange={handleFilterChange}
                                    className="form-control"
                                    placeholder="Order no, name, email..."
                                />

                            </div>

                            {/* Order Status */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Order Status
                                </label>

                                <select
                                    name="order_status"
                                    value={filters.order_status}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >
                                    <option value="">
                                        All Status
                                    </option>

                                    <option value="pending">
                                        Pending
                                    </option>

                                    <option value="processing">
                                        Processing
                                    </option>

                                    <option value="shipped">
                                        Shipped
                                    </option>

                                    <option value="delivered">
                                        Delivered
                                    </option>

                                    <option value="cancelled">
                                        Cancelled
                                    </option>

                                    <option value="refunded">
                                        Refunded
                                    </option>

                                </select>

                            </div>

                            {/* Payment Status */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Payment Status
                                </label>

                                <select
                                    name="payment_status"
                                    value={filters.payment_status}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >
                                    <option value="">
                                        All Payments
                                    </option>

                                    <option value="paid">
                                        Paid
                                    </option>

                                    <option value="pending">
                                        Pending
                                    </option>

                                    <option value="failed">
                                        Failed
                                    </option>

                                    <option value="refunded">
                                        Refunded
                                    </option>

                                </select>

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
                                        Order Date
                                    </option>

                                    <option value="order_number">
                                        Order Number
                                    </option>

                                    <option value="total_amount">
                                        Total Amount
                                    </option>

                                </select>

                            </div>

                            {/* Sort Order */}
                            <div className="col-md-2">

                                <label className="form-label">
                                    Sort Order
                                </label>

                                <select
                                    name="sort_order"
                                    value={filters.sort_order}
                                    onChange={handleFilterChange}
                                    className="form-select"
                                >
                                    <option value="DESC">
                                        Newest First
                                    </option>

                                    <option value="ASC">
                                        Oldest First
                                    </option>

                                </select>

                            </div>

                            {/* Buttons */}
                            <div className="col-md-4 d-flex align-items-end gap-2">

                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                >
                                    <i className="bi bi-search me-1"></i>
                                    Apply Filters
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={handleResetFilters}
                                >
                                    <i className="bi bi-arrow-counterclockwise me-1"></i>
                                    Reset
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

            {/* ==================================
                Order Table
            ================================== */}
            <div className="card shadow-sm">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h5 className="mb-0">
                            Order List
                        </h5>

                        <span className="text-muted">
                            {total} orders
                        </span>

                    </div>

                    {loading ? (

                        <div className="text-center py-5">
                            <div
                                className="spinner-border text-primary"
                                role="status"
                            ></div>

                            <div className="mt-2">
                                Loading orders...
                            </div>
                        </div>

                    ) : orders.length === 0 ? (

                        <div className="alert alert-info">
                            No orders found.
                        </div>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-bordered table-hover align-middle">

                                <thead className="table-light">

                                    <tr>
                                        <th>#</th>
                                        <th>Order</th>
                                        <th>Customer</th>
                                        <th>Total</th>
                                        <th>Payment</th>
                                        <th>Order Status</th>
                                        <th>Date</th>
                                        <th width="180">Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {orders.map((order, index) => (

                                        <tr key={order.id}>

                                            <td>
                                                {(page - 1) * limit + index + 1}
                                            </td>

                                            <td>
                                                <strong>
                                                    #{order.order_number || order.id}
                                                </strong>
                                            </td>

                                            <td>
                                                <div>
                                                    <strong>
                                                        {order.customer_name || '-'}
                                                    </strong>
                                                </div>

                                                <small className="text-muted">
                                                    {order.customer_email || ''}
                                                </small>
                                            </td>

                                            <td>
                                                <strong>
                                                    {formatAmount(order.total_amount)}
                                                </strong>
                                            </td>

                                            <td>
                                                {getPaymentStatusBadge(
                                                    order.payment_status
                                                )}
                                            </td>

                                            <td>
                                                {getOrderStatusBadge(
                                                    order.order_status
                                                )}
                                            </td>

                                            <td>
                                                {formatDate(order.created_at)}
                                            </td>

                                            <td>

                                                <div className="d-flex gap-1">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        title="View Order"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/orders/${order.id}`
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-eye"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-secondary"
                                                        title="Edit Order"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/orders/edit/${order.id}`
                                                            )
                                                        }
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        title="Delete Order"
                                                        onClick={() =>
                                                            handleDelete(order.id)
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

                    {/* ==================================
                        Pagination
                    ================================== */}
                    {totalPages > 1 && (

                        <div className="d-flex justify-content-between align-items-center mt-3">

                            <div className="text-muted">
                                Page {page} of {totalPages}
                            </div>

                            <div className="btn-group">

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    disabled={page <= 1}
                                    onClick={() =>
                                        setPage(prev => prev - 1)
                                    }
                                >
                                    <i className="bi bi-chevron-left"></i>
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                )
                                    .slice(
                                        Math.max(0, page - 3),
                                        Math.min(totalPages, page + 2)
                                    )
                                    .map(pageNumber => (

                                        <button
                                            type="button"
                                            key={pageNumber}
                                            className={`btn ${
                                                pageNumber === page
                                                    ? 'btn-primary'
                                                    : 'btn-outline-secondary'
                                            }`}
                                            onClick={() =>
                                                setPage(pageNumber)
                                            }
                                        >
                                            {pageNumber}
                                        </button>

                                    ))}

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    disabled={page >= totalPages}
                                    onClick={() =>
                                        setPage(prev => prev + 1)
                                    }
                                >
                                    <i className="bi bi-chevron-right"></i>
                                </button>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default OrderList;



const db = require('../config/database');

// =====================================================
// GET ORDERS
// GET /api/orders
// =====================================================
exports.getOrders = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = '',
            order_status = '',
            payment_status = '',
            date_from = '',
            date_to = '',
            sort_by = 'created_at',
            sort_order = 'DESC'
        } = req.query;

        const currentPage = Math.max(parseInt(page) || 1, 1);
        const perPage = Math.max(parseInt(limit) || 10, 1);
        const offset = (currentPage - 1) * perPage;

        let whereConditions = [];
        let queryParams = [];

        // =================================================
        // SEARCH
        // =================================================
        if (search.trim() !== '') {

            whereConditions.push(`
                (
                    order_number LIKE ?
                    OR customer_name LIKE ?
                    OR customer_email LIKE ?
                )
            `);

            const searchValue = `%${search.trim()}%`;

            queryParams.push(
                searchValue,
                searchValue,
                searchValue
            );
        }

        // =================================================
        // ORDER STATUS
        // =================================================
        if (order_status.trim() !== '') {

            whereConditions.push(`
                order_status = ?
            `);

            queryParams.push(order_status.trim());
        }

        // =================================================
        // PAYMENT STATUS
        // =================================================
        if (payment_status.trim() !== '') {

            whereConditions.push(`
                payment_status = ?
            `);

            queryParams.push(payment_status.trim());
        }

        // =================================================
        // DATE FROM
        // =================================================
        if (date_from.trim() !== '') {

            whereConditions.push(`
                DATE(created_at) >= ?
            `);

            queryParams.push(date_from.trim());
        }

        // =================================================
        // DATE TO
        // =================================================
        if (date_to.trim() !== '') {

            whereConditions.push(`
                DATE(created_at) <= ?
            `);

            queryParams.push(date_to.trim());
        }

        // =================================================
        // WHERE CLAUSE
        // =================================================
        let whereSQL = '';

        if (whereConditions.length > 0) {
            whereSQL = `
                WHERE ${whereConditions.join(' AND ')}
            `;
        }

        // =================================================
        // SAFE SORTING
        // =================================================
        const allowedSortColumns = {
            created_at: 'created_at',
            order_number: 'order_number',
            total_amount: 'total_amount'
        };

        const sortColumn =
            allowedSortColumns[sort_by] || 'created_at';

        const sortDirection =
            String(sort_order).toUpperCase() === 'ASC'
                ? 'ASC'
                : 'DESC';

        // =================================================
        // TOTAL COUNT
        // =================================================
        const countSQL = `
            SELECT COUNT(*) AS total
            FROM orders
            ${whereSQL}
        `;

        const [countRows] = await db.query(
            countSQL,
            queryParams
        );

        const total = Number(countRows[0]?.total || 0);

        // =================================================
        // GET ORDERS
        // =================================================
        const orderSQL = `
            SELECT
                id,
                order_number,
                customer_name,
                customer_email,
                total_amount,
                payment_status,
                order_status,
                created_at
            FROM orders
            ${whereSQL}
            ORDER BY ${sortColumn} ${sortDirection}
            LIMIT ? OFFSET ?
        `;

        const orderParams = [
            ...queryParams,
            perPage,
            offset
        ];

        const [orders] = await db.query(
            orderSQL,
            orderParams
        );

        // =================================================
        // RESPONSE
        // =================================================
        return res.json({
            success: true,
            orders,
            total,
            pagination: {
                current_page: currentPage,
                per_page: perPage,
                total,
                total_pages: Math.ceil(total / perPage)
            }
        });

    } catch (error) {

        console.error('Get Orders Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch orders.',
            error: error.message
        });
    }
};


// =====================================================
// GET SINGLE ORDER
// GET /api/orders/:id
// =====================================================
exports.getOrder = async (req, res) => {

    try {

        const { id } = req.params;

        const [orders] = await db.query(
            `
            SELECT *
            FROM orders
            WHERE id = ?
            LIMIT 1
            `,
            [id]
        );

        if (orders.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Order not found.'
            });

        }

        return res.json({
            success: true,
            order: orders[0]
        });

    } catch (error) {

        console.error('Get Order Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch order.',
            error: error.message
        });

    }
};


// =====================================================
// DELETE ORDER
// DELETE /api/orders/:id
// =====================================================
exports.deleteOrder = async (req, res) => {

    try {

        const { id } = req.params;

        // Check order
        const [existingOrder] = await db.query(
            `
            SELECT id
            FROM orders
            WHERE id = ?
            LIMIT 1
            `,
            [id]
        );

        if (existingOrder.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Order not found.'
            });

        }

        // Delete order
        await db.query(
            `
            DELETE FROM orders
            WHERE id = ?
            `,
            [id]
        );

        return res.json({
            success: true,
            message: 'Order deleted successfully.'
        });

    } catch (error) {

        console.error('Delete Order Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to delete order.',
            error: error.message
        });

    }
};


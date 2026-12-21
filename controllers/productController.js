const db = require('../config/database');

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {

    try {

        console.log('================================');
        console.log('PRODUCT FILTER REQUEST');
        console.log('================================');

        console.log(req.query);


        const {
            search = '',
            category_id = '',
            status = '',
            stock_status = '',
            min_price = '',
            max_price = '',
            date_from = '',
            date_to = '',
            sort_by = 'created_at',
            sort_order = 'DESC',
            page = 1,
            limit = 10
        } = req.query;


        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        */

        const pageNumber =
            Math.max(parseInt(page) || 1, 1);

        const limitNumber =
            Math.max(parseInt(limit) || 10, 1);

        const offset =
            (pageNumber - 1) * limitNumber;


        /*
        |--------------------------------------------------------------------------
        | WHERE
        |--------------------------------------------------------------------------
        */

        const conditions = [];
        const values = [];


        /*
        |--------------------------------------------------------------------------
        | Search
        |--------------------------------------------------------------------------
        */

        if (search.trim()) {

            conditions.push(`
                (
                    p.name LIKE ?
                    OR p.slug LIKE ?
                    OR p.sku LIKE ?
                )
            `);

            const keyword = `%${search.trim()}%`;

            values.push(
                keyword,
                keyword,
                keyword
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Category
        |--------------------------------------------------------------------------
        */

        if (category_id) {

            conditions.push(`
                p.category_id = ?
            `);

            values.push(category_id);
        }


        /*
        |--------------------------------------------------------------------------
        | Status
        |--------------------------------------------------------------------------
        */

        if (status) {

            conditions.push(`
                p.status = ?
            `);

            values.push(status);
        }


        /*
        |--------------------------------------------------------------------------
        | Minimum Price
        |--------------------------------------------------------------------------
        */

        if (min_price !== '') {

            conditions.push(`
                p.price >= ?
            `);

            values.push(Number(min_price));
        }


        /*
        |--------------------------------------------------------------------------
        | Maximum Price
        |--------------------------------------------------------------------------
        */

        if (max_price !== '') {

            conditions.push(`
                p.price <= ?
            `);

            values.push(Number(max_price));
        }


        /*
        |--------------------------------------------------------------------------
        | Stock
        |--------------------------------------------------------------------------
        */

        if (stock_status === 'in_stock') {

            conditions.push(`
                p.stock > 0
            `);

        }

        if (stock_status === 'out_of_stock') {

            conditions.push(`
                p.stock <= 0
            `);

        }

        if (stock_status === 'low_stock') {

            conditions.push(`
                p.stock > 0
                AND p.stock <= 5
            `);

        }


        /*
        |--------------------------------------------------------------------------
        | Date From
        |--------------------------------------------------------------------------
        */

        if (date_from) {

            conditions.push(`
                DATE(p.created_at) >= ?
            `);

            values.push(date_from);
        }


        /*
        |--------------------------------------------------------------------------
        | Date To
        |--------------------------------------------------------------------------
        */

        if (date_to) {

            conditions.push(`
                DATE(p.created_at) <= ?
            `);

            values.push(date_to);
        }


        /*
        |--------------------------------------------------------------------------
        | WHERE
        |--------------------------------------------------------------------------
        */

        const whereSQL =
            conditions.length
                ? `WHERE ${conditions.join(' AND ')}`
                : '';


        /*
        |--------------------------------------------------------------------------
        | Sorting
        |--------------------------------------------------------------------------
        */

        const allowedSortFields = {
            created_at: 'p.created_at',
            name: 'p.name',
            price: 'p.price',
            stock: 'p.stock'
        };

        const sortField =
            allowedSortFields[sort_by] ||
            'p.created_at';

        const sortDirection =
            String(sort_order).toUpperCase() === 'ASC'
                ? 'ASC'
                : 'DESC';


        /*
        |--------------------------------------------------------------------------
        | Count
        |--------------------------------------------------------------------------
        */

        const countSQL = `
            SELECT COUNT(*) AS total
            FROM products p
            ${whereSQL}
        `;

        console.log('COUNT SQL:', countSQL);
        console.log('COUNT VALUES:', values);

        const [countRows] =
            await db.query(
                countSQL,
                values
            );

        const total =
            Number(countRows[0]?.total || 0);


        /*
        |--------------------------------------------------------------------------
        | Products
        |--------------------------------------------------------------------------
        */

        const productSQL = `
            SELECT
                p.*
            FROM products p
            ${whereSQL}
            ORDER BY ${sortField} ${sortDirection}
            LIMIT ? OFFSET ?
        `;

        const productValues = [
            ...values,
            limitNumber,
            offset
        ];

        console.log('PRODUCT SQL:', productSQL);
        console.log(
            'PRODUCT VALUES:',
            productValues
        );


        const [products] =
            await db.query(
                productSQL,
                productValues
            );


        console.log(
            'FILTERED PRODUCTS:',
            products.length
        );


        return res.status(200).json({

            success: true,

            products,

            total,

            pagination: {
                page: pageNumber,
                limit: limitNumber,
                total,
                totalPages:
                    Math.ceil(
                        total / limitNumber
                    )
            }

        });


    } catch (error) {

        console.error(
            'PRODUCT FILTER ERROR:',
            error
        );

        return res.status(500).json({

            success: false,

            message:
                error.sqlMessage ||
                error.message ||
                'Failed to filter products.'

        });

    }

};


// GET SINGLE PRODUCT
exports.getProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const [products] = await db.query(
            `
            SELECT
                p.*,
                c.name AS category_name
            FROM products p
            LEFT JOIN categories c
                ON p.category_id = c.id
            WHERE p.id = ?
            `,
            [id]
        );

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const [images] = await db.query(
            `
            SELECT *
            FROM product_images
            WHERE product_id = ?
            ORDER BY sort_order ASC, id ASC
            `,
            [id]
        );

        const product = products[0];

        product.images = images;

        res.json({
            success: true,
            data: product
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch product'
        });
    }
};


// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
        const {
            category_id,
            name,
            slug,
            sku,
            short_description,
            description,
            featured_image,
            price,
            sale_price,
            cost_price,
            stock,
            status,
            featured,
            meta_title,
            meta_description
        } = req.body;

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Product name and slug are required'
            });
        }

        const [result] = await db.query(
            `
            INSERT INTO products
            (
                category_id,
                name,
                slug,
                sku,
                short_description,
                description,
                featured_image,
                price,
                sale_price,
                cost_price,
                stock,
                status,
                featured,
                meta_title,
                meta_description
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                category_id || null,
                name,
                slug,
                sku || null,
                short_description || null,
                description || null,
                featured_image || null,
                price || 0,
                sale_price || null,
                cost_price || null,
                stock || 0,
                status || 'draft',
                featured ? 1 : 0,
                meta_title || null,
                meta_description || null
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Slug or SKU already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to create product'
        });
    }
};


// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            category_id,
            name,
            slug,
            sku,
            short_description,
            description,
            featured_image,
            price,
            sale_price,
            cost_price,
            stock,
            status,
            featured,
            meta_title,
            meta_description
        } = req.body;

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Product name and slug are required'
            });
        }

        const [result] = await db.query(
            `
            UPDATE products
            SET
                category_id = ?,
                name = ?,
                slug = ?,
                sku = ?,
                short_description = ?,
                description = ?,
                featured_image = ?,
                price = ?,
                sale_price = ?,
                cost_price = ?,
                stock = ?,
                status = ?,
                featured = ?,
                meta_title = ?,
                meta_description = ?
            WHERE id = ?
            `,
            [
                category_id || null,
                name,
                slug,
                sku || null,
                short_description || null,
                description || null,
                featured_image || null,
                price || 0,
                sale_price || null,
                cost_price || null,
                stock || 0,
                status || 'draft',
                featured ? 1 : 0,
                meta_title || null,
                meta_description || null,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            message: 'Product updated successfully'
        });

    } catch (error) {
        console.error(error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'Slug or SKU already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to update product'
        });
    }
};


// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM products WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.json({
            success: true,
            message: 'Product deleted successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete product'
        });
    }
};
exports.uploadProductImage = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No image file received.'
            });
        }

        const imageUrl =
            `/uploads/products/${req.file.filename}`;

        return res.json({
            success: true,
            message: 'Product image uploaded successfully.',
            url: imageUrl,
            filename: req.file.filename
        });

    } catch (error) {

        console.error(
            'Product Image Upload Error:',
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
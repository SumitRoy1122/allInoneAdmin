const db = require('../config/database');
exports.getCategories = async (req, res) => {

    try {

        const [rows] = await db.execute(`
            SELECT
                id,
                parent_id,
                name,
                slug,
                description,
                image,
                status,
                sort_order,
                meta_title,
                meta_description,
                created_at,
                updated_at
            FROM categories
            ORDER BY sort_order ASC, id DESC
        `);

        res.json({
            success: true,
            data: rows
        });

    } catch (error) {

        console.error(
            'Get categories error:',
            error
        );

        res.status(500).json({
            success: false,
            message: 'Failed to fetch categories'
        });

    }

};


// ========================================
// GET SINGLE CATEGORY
// ========================================

exports.getCategory = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.execute(
            `
            SELECT
                id,
                parent_id,
                name,
                slug,
                description,
                image,
                status,
                sort_order,
                meta_title,
                meta_description,
                created_at,
                updated_at
            FROM categories
            WHERE id = ?
            `,
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });

        }

        res.json({
            success: true,
            data: rows[0]
        });

    } catch (error) {

        console.error(
            'Get category error:',
            error
        );

        res.status(500).json({
            success: false,
            message: 'Failed to fetch category'
        });

    }

};


// ========================================
// CREATE CATEGORY
// ========================================

exports.createCategory = async (req, res) => {

    try {

        const {
            parent_id,
            name,
            slug,
            description,
            image,
            status,
            sort_order,
            meta_title,
            meta_description
        } = req.body;


        if (!name || !slug) {

            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });

        }


        const [result] = await db.execute(
            `
            INSERT INTO categories
            (
                parent_id,
                name,
                slug,
                description,
                image,
                status,
                sort_order,
                meta_title,
                meta_description
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                parent_id || null,
                name,
                slug,
                description || null,
                image || null,
                status || 'active',
                sort_order || 0,
                meta_title || null,
                meta_description || null
            ]
        );


        res.status(201).json({

            success: true,

            message: 'Category created successfully',

            data: {
                id: result.insertId
            }

        });

    } catch (error) {

        console.error(
            'Create category error:',
            error
        );


        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                success: false,
                message: 'Category slug already exists'
            });

        }


        res.status(500).json({
            success: false,
            message: 'Failed to create category'
        });

    }

};


// ========================================
// UPDATE CATEGORY
// ========================================

exports.updateCategory = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            parent_id,
            name,
            slug,
            description,
            image,
            status,
            sort_order,
            meta_title,
            meta_description
        } = req.body;


        if (!name || !slug) {

            return res.status(400).json({
                success: false,
                message: 'Name and slug are required'
            });

        }


        // Prevent category from becoming its own parent

        if (
            parent_id &&
            Number(parent_id) === Number(id)
        ) {

            return res.status(400).json({
                success: false,
                message: 'Category cannot be its own parent'
            });

        }


        const [result] = await db.execute(
            `
            UPDATE categories

            SET
                parent_id = ?,
                name = ?,
                slug = ?,
                description = ?,
                image = ?,
                status = ?,
                sort_order = ?,
                meta_title = ?,
                meta_description = ?

            WHERE id = ?
            `,
            [
                parent_id || null,
                name,
                slug,
                description || null,
                image || null,
                status || 'active',
                sort_order || 0,
                meta_title || null,
                meta_description || null,
                id
            ]
        );


        if (result.affectedRows === 0) {

            return res.status(404).json({
                success: false,
                message: 'Category not found'
            });

        }


        res.json({

            success: true,

            message: 'Category updated successfully'

        });

    } catch (error) {

        console.error(
            'Update category error:',
            error
        );


        if (error.code === 'ER_DUP_ENTRY') {

            return res.status(409).json({
                success: false,
                message: 'Category slug already exists'
            });

        }


        res.status(500).json({
            success: false,
            message: 'Failed to update category'
        });

    }

};


// ========================================
// DELETE CATEGORY
// ========================================

exports.deleteCategory = async (req, res) => {

    try {

        const { id } = req.params;


        // Check child categories

        const [children] = await db.execute(
            `
            SELECT id
            FROM categories
            WHERE parent_id = ?
            LIMIT 1
            `,
            [id]
        );


        if (children.length > 0) {

            return res.status(400).json({

                success: false,

                message:
                    'Cannot delete category. Please remove or move its subcategories first.'

            });

        }


        const [result] = await db.execute(
            `
            DELETE FROM categories
            WHERE id = ?
            `,
            [id]
        );


        if (result.affectedRows === 0) {

            return res.status(404).json({

                success: false,

                message: 'Category not found'

            });

        }


        res.json({

            success: true,

            message: 'Category deleted successfully'

        });

    } catch (error) {

        console.error(
            'Delete category error:',
            error
        );


        res.status(500).json({

            success: false,

            message: 'Failed to delete category'

        });

    }

};


const db = require('../config/database');

// GET ALL MENUS
exports.getMenus = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT *
            FROM menus
            ORDER BY id DESC
        `);

        res.json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error('Get Menus Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch menus'
        });
    }
};


// GET SINGLE MENU WITH ITEMS
/*exports.getMenu = async (req, res) => {
    try {
        const { id } = req.params;

        const [menus] = await db.query(
            `SELECT * FROM menus WHERE id = ? LIMIT 1`,
            [id]
        );

        if (menus.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Menu not found'
            });
        }

        const [items] = await db.query(`
            SELECT *
            FROM menu_items
            WHERE menu_id = ?
            ORDER BY sort_order ASC, id ASC
        `, [id]);

        res.json({
            success: true,
            data: {
                ...menus[0],
                items
            }
        });

    } catch (error) {
        console.error('Get Menu Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch menu'
        });
    }
};*/

exports.getMenu = async (req, res) => {
console.log(req.params);
    try {

        const { id } = req.params;
        
        const [menus] = await db.query(
            `
            SELECT
                id,
                name,
                location,
                status,
                created_at,
                updated_at
            FROM menus
            WHERE id = ?
            LIMIT 1
            `,
            [id]
        );


        if (menus.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Menu not found'
            });
        }


        const [items] = await db.query(
            `
            SELECT
                id,
                menu_id,
                parent_id,
                title,
                item_type,
                item_id,
                url,
                target,
                sort_order,
                status,
                created_at,
                updated_at
            FROM menu_items
            WHERE menu_id = ?
            ORDER BY sort_order ASC, id ASC
            `,
            [id]
        );


        res.json({

            success: true,

            data: {
                ...menus[0],
                items: items
            }

        });


    } catch (error) {
        
        console.error(
            'Get Menu Error:',
            error
        );

        res.status(500).json({

            success: false,

            message:
                error.message ||
                'Failed to fetch menu'

        });
    }
};


// CREATE MENU
exports.createMenu = async (req, res) => {
    try {
        const {
            name,
            location,
            status
        } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Menu name is required'
            });
        }

        const [result] = await db.query(`
            INSERT INTO menus
            (
                name,
                location,
                status
            )
            VALUES (?, ?, ?)
        `, [
            name.trim(),
            location || 'header',
            status || 'active'
        ]);

        res.status(201).json({
            success: true,
            message: 'Menu created successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error('Create Menu Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to create menu'
        });
    }
};


// UPDATE MENU
exports.updateMenu = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            location,
            status
        } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Menu name is required'
            });
        }

        await db.query(`
            UPDATE menus
            SET
                name = ?,
                location = ?,
                status = ?
            WHERE id = ?
        `, [
            name.trim(),
            location || 'header',
            status || 'active',
            id
        ]);

        res.json({
            success: true,
            message: 'Menu updated successfully'
        });

    } catch (error) {
        console.error('Update Menu Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update menu'
        });
    }
};


// DELETE MENU
exports.deleteMenu = async (req, res) => {
    try {
        const { id } = req.params;

        await db.query(
            `DELETE FROM menus WHERE id = ?`,
            [id]
        );

        res.json({
            success: true,
            message: 'Menu deleted successfully'
        });

    } catch (error) {
        console.error('Delete Menu Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete menu'
        });
    }
};


// GET MENU ITEMS
exports.getMenuItems = async (req, res) => {
    try {
        const { id } = req.params;

        const [items] = await db.query(`
            SELECT *
            FROM menu_items
            WHERE menu_id = ?
            ORDER BY sort_order ASC, id ASC
        `, [id]);

        res.json({
            success: true,
            data: items
        });

    } catch (error) {
        console.error('Get Menu Items Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch menu items'
        });
    }
};


// ADD MENU ITEM
exports.createMenuItem = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            parent_id,
            title,
            item_type,
            item_id,
            url,
            target,
            sort_order,
            status
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Menu item title is required'
            });
        }

        let finalUrl = url || null;

        // Generate URL for dynamic content
        if (
            item_type !== 'custom' &&
            item_id
        ) {
            finalUrl = url || null;
        }

        const [result] = await db.query(`
            INSERT INTO menu_items
            (
                menu_id,
                parent_id,
                title,
                item_type,
                item_id,
                url,
                target,
                sort_order,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            id,
            parent_id || null,
            title.trim(),
            item_type || 'custom',
            item_id || null,
            finalUrl,
            target || '_self',
            Number(sort_order) || 0,
            status || 'active'
        ]);

        res.status(201).json({
            success: true,
            message: 'Menu item added successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error('Create Menu Item Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to add menu item'
        });
    }
};


// UPDATE MENU ITEM
exports.updateMenuItem = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            parent_id,
            title,
            item_type,
            item_id,
            url,
            target,
            sort_order,
            status
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Menu item title is required'
            });
        }

        await db.query(`
            UPDATE menu_items
            SET
                parent_id = ?,
                title = ?,
                item_type = ?,
                item_id = ?,
                url = ?,
                target = ?,
                sort_order = ?,
                status = ?
            WHERE id = ?
        `, [
            parent_id || null,
            title.trim(),
            item_type || 'custom',
            item_id || null,
            url || null,
            target || '_self',
            Number(sort_order) || 0,
            status || 'active',
            id
        ]);

        res.json({
            success: true,
            message: 'Menu item updated successfully'
        });

    } catch (error) {
        console.error('Update Menu Item Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update menu item'
        });
    }
};


// DELETE MENU ITEM
exports.deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;

        await db.query(
            `DELETE FROM menu_items WHERE id = ?`,
            [id]
        );

        res.json({
            success: true,
            message: 'Menu item deleted successfully'
        });

    } catch (error) {
        console.error('Delete Menu Item Error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete menu item'
        });
    }
};


// ============================================================
// REORDER MENU ITEMS
// ============================================================
exports.reorderMenuItems = async (req, res) => {
    const connection = await db.getConnection();

    try {
        const { menuId } = req.params;
        const { items } = req.body;

        if (!menuId) {
            return res.status(400).json({
                success: false,
                message: 'Menu ID is required.'
            });
        }

        if (!Array.isArray(items)) {
            return res.status(400).json({
                success: false,
                message: 'Items must be an array.'
            });
        }

        await connection.beginTransaction();

        for (let index = 0; index < items.length; index++) {
            const item = items[index];

            if (!item.id) {
                continue;
            }

            let parentId = item.parent_id;

            if (
                parentId === '' ||
                parentId === undefined ||
                parentId === 0 ||
                parentId === '0'
            ) {
                parentId = null;
            }

            await connection.query(
                `
                UPDATE menu_items
                SET
                    parent_id = ?,
                    sort_order = ?
                WHERE id = ?
                AND menu_id = ?
                `,
                [
                    parentId,
                    index,
                    item.id,
                    menuId
                ]
            );
        }

        await connection.commit();

        return res.json({
            success: true,
            message: 'Menu structure saved successfully.'
        });

    } catch (error) {

        await connection.rollback();

        console.error(
            'Reorder Menu Items Error:',
            error
        );

        return res.status(500).json({
            success: false,
            message: 'Failed to save menu structure.',
            error: error.message
        });

    } finally {
        connection.release();
    }
};


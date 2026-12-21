
const db = require('../config/database');


// =====================================================
// GET ALL SLIDERS
// =====================================================

exports.getSliders = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT
                id,
                title,
                subtitle,
                image,
                button_text,
                button_url,
                status,
                sort_order,
                created_at,
                updated_at
            FROM sliders
            ORDER BY sort_order ASC, id DESC
        `);


        res.json({
            success: true,
            data: rows
        });


    } catch (error) {

        console.error('Get Sliders Error:', error);


        res.status(500).json({
            success: false,
            message: 'Failed to fetch sliders'
        });

    }

};



// =====================================================
// GET SINGLE SLIDER
// =====================================================

exports.getSlider = async (req, res) => {

    try {

        const { id } = req.params;


        const [rows] = await db.query(`
            SELECT
                id,
                title,
                subtitle,
                image,
                button_text,
                button_url,
                status,
                sort_order,
                created_at,
                updated_at
            FROM sliders
            WHERE id = ?
            LIMIT 1
        `, [id]);


        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Slider not found'
            });

        }


        res.json({
            success: true,
            data: rows[0]
        });


    } catch (error) {

        console.error('Get Slider Error:', error);


        res.status(500).json({
            success: false,
            message: 'Failed to fetch slider'
        });

    }

};



// =====================================================
// CREATE SLIDER
// =====================================================

exports.createSlider = async (req, res) => {

    try {

        const {
            title,
            subtitle,
            image,
            button_text,
            button_url,
            status,
            sort_order
        } = req.body;


        // ---------------------------------------------
        // VALIDATION
        // ---------------------------------------------

        if (!image || !image.trim()) {

            return res.status(400).json({
                success: false,
                message: 'Slider image is required'
            });

        }


        // ---------------------------------------------
        // INSERT
        // ---------------------------------------------

        const [result] = await db.query(`
            INSERT INTO sliders
            (
                title,
                subtitle,
                image,
                button_text,
                button_url,
                status,
                sort_order
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            title?.trim() || null,
            subtitle?.trim() || null,
            image.trim(),
            button_text?.trim() || null,
            button_url?.trim() || null,
            status || 'active',
            Number(sort_order) || 0
        ]);


        res.status(201).json({
            success: true,
            message: 'Slider created successfully',
            id: result.insertId
        });


    } catch (error) {

        console.error('Create Slider Error:', error);


        res.status(500).json({
            success: false,
            message: 'Failed to create slider'
        });

    }

};



// =====================================================
// UPDATE SLIDER
// =====================================================

exports.updateSlider = async (req, res) => {

    try {

        const { id } = req.params;


        const {
            title,
            subtitle,
            image,
            button_text,
            button_url,
            status,
            sort_order
        } = req.body;


        // ---------------------------------------------
        // VALIDATION
        // ---------------------------------------------

        if (!image || !image.trim()) {

            return res.status(400).json({
                success: false,
                message: 'Slider image is required'
            });

        }


        // ---------------------------------------------
        // CHECK SLIDER
        // ---------------------------------------------

        const [existing] = await db.query(
            `
            SELECT id
            FROM sliders
            WHERE id = ?
            `,
            [id]
        );


        if (existing.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Slider not found'
            });

        }


        // ---------------------------------------------
        // UPDATE
        // ---------------------------------------------

        await db.query(`
            UPDATE sliders
            SET
                title = ?,
                subtitle = ?,
                image = ?,
                button_text = ?,
                button_url = ?,
                status = ?,
                sort_order = ?
            WHERE id = ?
        `, [
            title?.trim() || null,
            subtitle?.trim() || null,
            image.trim(),
            button_text?.trim() || null,
            button_url?.trim() || null,
            status || 'active',
            Number(sort_order) || 0,
            id
        ]);


        res.json({
            success: true,
            message: 'Slider updated successfully'
        });


    } catch (error) {

        console.error('Update Slider Error:', error);


        res.status(500).json({
            success: false,
            message: 'Failed to update slider'
        });

    }

};



// =====================================================
// DELETE SLIDER
// =====================================================

exports.deleteSlider = async (req, res) => {

    try {

        const { id } = req.params;


        // ---------------------------------------------
        // CHECK SLIDER
        // ---------------------------------------------

        const [existing] = await db.query(
            `
            SELECT id
            FROM sliders
            WHERE id = ?
            `,
            [id]
        );


        if (existing.length === 0) {

            return res.status(404).json({
                success: false,
                message: 'Slider not found'
            });

        }


        // ---------------------------------------------
        // DELETE
        // ---------------------------------------------

        await db.query(
            `
            DELETE FROM sliders
            WHERE id = ?
            `,
            [id]
        );


        res.json({
            success: true,
            message: 'Slider deleted successfully'
        });


    } catch (error) {

        console.error('Delete Slider Error:', error);


        res.status(500).json({
            success: false,
            message: 'Failed to delete slider'
        });

    }

};



const db = require('../config/database');
const path = require('path');
const fs = require('fs');


// ==========================================
// GET THEME
// ==========================================

exports.getTheme = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT *
            FROM theme_settings
            ORDER BY id ASC
            LIMIT 1
        `);

        res.json({
            success: true,
            data: rows.length ? rows[0] : {}
        });

    } catch (error) {

        console.error('Get Theme Error:', error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


/*
|--------------------------------------------------------------------------
| UPDATE THEME
|--------------------------------------------------------------------------
*/


exports.updateTheme = async (req, res) => {
    try {
        console.log('==============================');
        console.log('UPDATE THEME REQUEST');
        console.log('==============================');

        console.log('Request body:');
        console.log(req.body);

        const allowedFields = [
            'site_name',
            'site_logo',
            'site_favicon',
            'site_tagline',

            'topbar_enabled',
            'topbar_text',
            'topbar_phone',
            'topbar_email',
            'topbar_background',
            'topbar_text_color',

            'header_layout',
            'header_background',
            'header_background_image',
            'header_text_color',
            'header_sticky',
            'header_border_color',
            'header_height',

            'nav_background',
            'nav_text_color',
            'nav_hover_color',
            'nav_active_color',
            'nav_font_size',

            'social_facebook',
            'social_instagram',
            'social_youtube',
            'social_twitter',
            'social_linkedin',
            'social_pinterest',
            'social_whatsapp',
            'social_telegram',

            'footer_logo',
            'footer_background',
            'footer_background_image',
            'footer_text_color',
            'footer_about',
            'footer_copyright',
            'footer_border_color',

            'meta_title',
            'meta_description',
            'default_og_image',

            'google_analytics',
            'custom_css',
            'custom_js'
        ];

        const updateFields = [];
        const values = [];

        allowedFields.forEach((field) => {

            if (req.body[field] !== undefined) {

                updateFields.push(
                    `\`${field}\` = ?`
                );

                values.push(
                    req.body[field]
                );
            }
        });

        if (updateFields.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No theme settings received.'
            });
        }

        const sql = `
            UPDATE theme_settings
            SET ${updateFields.join(', ')}
            WHERE id = 1
        `;

        console.log('SQL:');
        console.log(sql);

        console.log('Values:');
        console.log(values);

        const [result] = await db.query(
            sql,
            values
        );

        console.log('Update result:', result);

        /*
        |--------------------------------------------------------------------------
        | Get updated theme
        |--------------------------------------------------------------------------
        */

        const [rows] = await db.query(
            `
            SELECT *
            FROM theme_settings
            WHERE id = 1
            LIMIT 1
            `
        );

        if (!rows.length) {
            return res.status(404).json({
                success: false,
                message:
                    'Theme settings record not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message:
                'Theme settings saved successfully.',
            theme: rows[0]
        });

    } catch (error) {

        console.error(
            '=============================='
        );

        console.error(
            'UPDATE THEME ERROR'
        );

        console.error(
            '=============================='
        );

        console.error(
            'Message:',
            error.message
        );

        console.error(
            'Code:',
            error.code
        );

        console.error(
            'SQL State:',
            error.sqlState
        );

        console.error(
            'SQL Message:',
            error.sqlMessage
        );

        console.error(
            'Stack:',
            error.stack
        );

        return res.status(500).json({
            success: false,
            message:
                error.sqlMessage ||
                error.message ||
                'Failed to save theme settings.',

            code: error.code || null
        });
    }
};




/*
|--------------------------------------------------------------------------
| UPLOAD THEME IMAGE
|--------------------------------------------------------------------------
*/


exports.uploadThemeImage = async (req, res) => {
    try {
        console.log('=== THEME IMAGE UPLOAD ===');

        console.log('req.file:', req.file);

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No image file received.'
            });
        }

        const imageUrl =
            `/uploads/theme/${req.file.filename}`;

        console.log('Image uploaded:', imageUrl);

        return res.status(200).json({
            success: true,
            message: 'Image uploaded successfully.',
            url: imageUrl,
            filename: req.file.filename
        });

    } catch (error) {
        console.error(
            'Theme Image Upload Error:',
            error
        );

        return res.status(500).json({
            success: false,
            message:
                error.message ||
                'Image upload failed.'
        });
    }
};


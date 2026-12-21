const db = require('../config/database');

// Get all pages
exports.getPages = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM pages ORDER BY id DESC'
        );

        res.json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch Pages'
        });
    }
};


// Get single post
exports.getPage = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT * FROM pages WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pages not found'
            });
        }

        res.json({
            success: true,
            data: rows[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch Pages'
        });
    }
};


// Create Pages
/*exports.createPage = async (req, res) => {
    try {
        const {
            title,
            slug,
            summary,
            longdescription,
            status,
            metatitle,
            metadescription,
            headerimage,
            thumnailimage,
            pageschema,
            createdat,
            updatedat
        } = req.body;

        if (!title || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Title and slug are required'
            });
        }

        const [result] = await db.query(
            `INSERT INTO pages
            (title, slug, summary, longdescription, status, metatitle, metadescription, headerimage, thumnailimage, pageschema, createdat, updatedat)
            VALUES (?, ?, ?, ?, ?,?, ?, ?, ?, ?, ?)`,
            [
                title,
                slug,
                summary || null,
                longdescription || null,
                metatitle || null,
                metadescription || null,
                headerimage || null,
                thumnailimage || null,
                pageschema || null,
                status || 'draft'
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Pages created successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to create Pages'
        });
    }
};*/

exports.createPage = async (req, res) => {
    try {
        const allowedLayouts = [
                {
                    label: 'Default Layout',
                    value: 'default'
                },
                {
                    label: 'Full Width',
                    value: 'full-width'
                },
                {
                    label: 'Left Sidebar',
                    value: 'left-sidebar'
                },
                {
                    label: 'Right Sidebar',
                    value: 'right-sidebar'
                }
    ];

        const {
            title,
            slug,
            excerpt,
            featured_image,
            content,
            layout,
            status
        } = req.body;
        const selectedLayout = allowedLayouts.includes(layout) ? layout : 'default';
        if (!title || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Title and slug are required'
            });

        }

        const [result] = await db.execute(
            `
            INSERT INTO pages
            (
                title,
                slug,
                excerpt,
                featured_image,
                content,
                layout,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
            `,
            [
                title,
                slug,
                excerpt || null,
                featured_image || null,
                content || '',
                selectedLayout,
                status || 'draft'
            ]
        );

        res.status(201).json({

            success: true,

            message: 'Page created successfully',

            data: {
                id: result.insertId
            }

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: 'Failed to create page'

        });

    }

};


// Update Pages
/*exports.updatePage = async (req, res) => {
    try {
        const { id } = req.params;

        const {
             title,
            slug,
            summary,
            longdescription,
            status,
            metatitle,
            metadescription,
            headerimage,
            thumnailimage,
            pageschema,
            createdat,
            updatedat
        } = req.body;

        const [result] = await db.query(
            `UPDATE pages
             SET title = ?,
                 slug = ?,
                 summary = ?,
                 longdescription = ?,
                 metatitle = ?,
                 metadescription = ?,
                 headerimage = ?,
                 thumnailimage = ?,
                 pageschema = ?,
                 status = ?
             WHERE id = ?`,
            [
                title,
                slug,
                summary || null,
                longdescription || null,
                status || 'draft',
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pages not found'
            });
        }

        res.json({
            success: true,
            message: 'Pages updated successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to update Pages'
        });
    }
};*/

exports.updatePage = async (req, res) => {

    try {

             const allowedLayouts = [
                {
                    label: 'Default Layout',
                    value: 'default'
                },
                {
                    label: 'Full Width',
                    value: 'full-width'
                },
                {
                    label: 'Left Sidebar',
                    value: 'left-sidebar'
                },
                {
                    label: 'Right Sidebar',
                    value: 'right-sidebar'
                }
    ];

        const { id } = req.params;

        const {
            title,
            slug,
            excerpt,
            featured_image,
            content,
            layout,
            status
        } = req.body;
        const selectedLayout = allowedLayouts.includes(layout) ? layout : 'default';
        const [result] = await db.execute(
            `
            UPDATE pages

            SET
                title = ?,
                slug = ?,
                excerpt = ?,
                featured_image = ?,
                content = ?,
                layout = ?,
                status = ?

            WHERE id = ?
            `,
            [
                title,
                slug,
                excerpt || null,
                featured_image || null,
                content || '',
                selectedLayout,
                status || 'draft',
                id
            ]
        );

        if (result.affectedRows === 0) {

            return res.status(404).json({

                success: false,

                message: 'Page not found'

            });

        }

        res.json({

            success: true,

            message: 'Page updated successfully'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: 'Failed to update page'

        });

    }

};


// Delete Pages
exports.deletePage = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM pages WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pages not found'
            });
        }

        res.json({
            success: true,
            message: 'Pages deleted successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete Pages'
        });
    }
};

const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(
    __dirname,
    '../uploads/pages'
);

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, {
        recursive: true
    });
}

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, uploadDir);

    },

    filename: function (req, file, cb) {

        const extension =
            path.extname(file.originalname);

        const filename =
            Date.now() +
            '-' +
            Math.round(Math.random() * 1E9) +
            extension;

        cb(null, filename);

    }

});

const upload = multer({

    storage: storage,

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: function (req, file, cb) {

        if (
            file.mimetype.startsWith('image/')
        ) {

            cb(null, true);

        } else {

            cb(
                new Error(
                    'Only image files are allowed'
                )
            );

        }

    }

});

exports.uploadPageImage = [
    upload.single('image'),

    (req, res) => {

        try {

            if (!req.file) {

                return res.status(400).json({
                    success: false,
                    message: 'No image uploaded'
                });

            }

            const imageUrl =
                `${req.protocol}://${req.get('host')}/uploads/pages/${req.file.filename}`;

            res.json({

                success: true,

                message: 'Image uploaded successfully',

                url: imageUrl,

                filename: req.file.filename

            });

        } catch (error) {

            console.error(
                'Upload error:',
                error
            );

            res.status(500).json({

                success: false,

                message: 'Image upload failed'

            });

        }

    }
];
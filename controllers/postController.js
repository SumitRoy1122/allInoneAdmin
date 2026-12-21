const db = require('../config/database');

// Get all posts
exports.getPosts = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM posts ORDER BY id DESC'
        );

        res.json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch posts'
        });
    }
};


// Get single post
exports.getPost = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT * FROM posts WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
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
            message: 'Failed to fetch post'
        });
    }
};


// Create post
exports.createPost = async (req, res) => {
    try {
        const {
            title,
            slug,
            excerpt,
            content,
            status
        } = req.body;

        if (!title || !slug) {
            return res.status(400).json({
                success: false,
                message: 'Title and slug are required'
            });
        }

        const [result] = await db.query(
            `INSERT INTO posts
            (title, slug, excerpt, content, status)
            VALUES (?, ?, ?, ?, ?)`,
            [
                title,
                slug,
                excerpt || null,
                content || null,
                status || 'draft'
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Post created successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to create post'
        });
    }
};


// Update post
exports.updatePost = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            slug,
            excerpt,
            content,
            status
        } = req.body;

        const [result] = await db.query(
            `UPDATE posts
             SET title = ?,
                 slug = ?,
                 excerpt = ?,
                 content = ?,
                 status = ?
             WHERE id = ?`,
            [
                title,
                slug,
                excerpt || null,
                content || null,
                status || 'draft',
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.json({
            success: true,
            message: 'Post updated successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to update post'
        });
    }
};


// Delete post
exports.deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM posts WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            });
        }

        res.json({
            success: true,
            message: 'Post deleted successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete post'
        });
    }
};
const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// Get all pages

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }


        // Find admin
        const [admins] = await db.query(
            'SELECT * FROM users WHERE email = ? LIMIT 1',
            [email]
        );


        if (admins.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }


        const admin = admins[0];


        // Check status
        if (admin.status !== 'active') {
            return res.status(403).json({
                success: false,
                message: 'Your account is inactive'
            });
        }


        // Check password
        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        );


        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }


        // Generate JWT
        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        );


        res.json({
            success: true,
            message: 'Login successful',

            token: token,

            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        });


    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
};


exports.getUsers = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM users ORDER BY id DESC'
        );

        res.json({
            success: true,
            data: rows
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to fetch user'
        });
    }
};


// Get single post
exports.getUser = async (req, res) => {
    try {
        const { id } = req.params;

        const [rows] = await db.query(
            'SELECT * FROM users WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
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

const now = new Date();
const formatted =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, '0') + "-" +
    String(now.getDate()).padStart(2, '0') + " " +
    String(now.getHours()).padStart(2, '0') + ":" +
    String(now.getMinutes()).padStart(2, '0') + ":" +
    String(now.getSeconds()).padStart(2, '0');
    console.log(formatted)
// Create Pages
exports.registerUser = async (req, res) => {
    //const nameis = fname+' '+lname;
    try {
        const {
            fname,
            lname,
            email,
            password,
            bio,
            status,
            uniqueid,
            usertype,
            avatar,
            createdat,
            updatedat
        } = req.body;

        if (!fname || !lname) {
            return res.status(400).json({
                success: false,
                message: 'Title and slug are required'
            });
        }

        const [result] = await db.query(
            `INSERT INTO users
            (fname,lname,email,password,bio,status,uniqueid,usertype,avatar,createdat,updatedat)
            VALUES (?, ?, ?, ?, ?,?, ?, ?, ?,?,?)`,
            [
                fname,
                lname,
                email,
                password,
                bio || null,
                status || 'draft',
                uniqueid,
                usertype,
                avatar,
                formatted,
                formatted
            ]
        );

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to create User'
        });
    }
};


// Update Pages
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const {
              fname,
            lname,
            email,
            password,
            bio,
            status,
            uniqueid,
            usertype,
            avatar,
            updatedat
        } = req.body;

        const [result] = await db.query(
            `UPDATE users
             SET fname = ?,
                 lname = ?,
                 email = ?,
                 password = ?,
                 bio = ?,
                 status = ?,
                 uniqueid = ?,
                 usertype = ?,
                 avatar = ?,
            updatedat = ?
             WHERE id = ?`,
            [
              fname,
                lname,
                email,
                password,
                bio || null,
                status || 'draft',
                uniqueid,
                usertype,
                avatar,
                formatted,
                [id]
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User updated successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to update User'
        });
    }
};


// Delete Pages
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'User deleted successfully'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete User'
        });
    }
};


exports.login = async (req, res) => {
    console.log('test');
    try {

        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }


        // Find admin
        const [admins] = await db.query(
            'SELECT * FROM users WHERE email = ? LIMIT 1',
            [email]
        );


        if (admins.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }


        const admin = admins[0];


        // Check status
        if (admin.status !== 'active') {
            return res.status(403).json({
                success: false,
                message: 'Your account is inactive'
            });
        }


        // Check password
        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        );


        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }


        // Generate JWT
        const token = jwt.sign(
            {
                id: admin.id,
                email: admin.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        );


        res.json({
            success: true,
            message: 'Login successful',

            token: token,

            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        });


    } catch (error) {

        console.error(error);
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
};


exports.generatePassword = async (req, res) => {
    let hash = bcrypt.hashSync( req.params.name, 10 );
    console.log(hash);
    console.log('test');
};





const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(
    __dirname,
    '../uploads/avtar'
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

exports.uploadAvatar = [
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
                `${req.protocol}://${req.get('host')}/uploads/avtar/${req.file.filename}`;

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
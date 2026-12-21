const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(
    __dirname,
    '../uploads/products'
);

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, {
        recursive: true
    });
}

const storage = multer.diskStorage({

    destination: function (
        req,
        file,
        cb
    ) {
        cb(null, uploadDir);
    },

    filename: function (
        req,
        file,
        cb
    ) {

        const extension =
            path.extname(
                file.originalname
            ).toLowerCase();

        const filename =
            `product-${Date.now()}-${Math.round(
                Math.random() * 100000
            )}${extension}`;

        cb(
            null,
            filename
        );
    }

});


const fileFilter = (
    req,
    file,
    cb
) => {

    const allowedTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'image/gif'
    ];

    if (
        allowedTypes.includes(
            file.mimetype
        )
    ) {

        cb(null, true);

    } else {

        cb(
            new Error(
                'Only JPG, PNG, WEBP and GIF images are allowed.'
            )
        );

    }

};


const upload = multer({

    storage,

    limits: {
        fileSize:
            5 * 1024 * 1024
    },

    fileFilter

});


module.exports = upload;


const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const {
    getTheme,
    updateTheme,
    uploadThemeImage
} = require('../controllers/themeController');


/*
|--------------------------------------------------------------------------
| Upload Theme Image
|--------------------------------------------------------------------------
*/

router.post(
    '/upload-image',
    upload.single('image'),
    uploadThemeImage
);


/*
|--------------------------------------------------------------------------
| Get Theme
|--------------------------------------------------------------------------
*/

router.get(
    '/',
    getTheme
);


/*
|--------------------------------------------------------------------------
| Update Theme
|--------------------------------------------------------------------------
*/

router.put(
    '/',
    updateTheme
);


module.exports = router;


const express = require('express');

const router = express.Router();

const {
    getPages,
    getPage,
    createPage,
    updatePage,
    deletePage,
    uploadPageImage
} = require('../controllers/pageController');


router.get('/', getPages);

router.get('/:id', getPage);

router.post('/', createPage);

router.put('/:id', updatePage);

router.delete('/:id', deletePage);
router.post('/upload-image',uploadPageImage);

module.exports = router;
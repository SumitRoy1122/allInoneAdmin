const express = require('express');

const router = express.Router();

const {
    getMenus,
    getMenu,
    createMenu,
    updateMenu,
    deleteMenu,
    getMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
    reorderMenuItems
} = require('../controllers/menuController');


// MENUS
router.get('/', getMenus);

router.get('/:id', getMenu);

router.post('/', createMenu);

router.put('/:id', updateMenu);

router.delete('/:id', deleteMenu);


// MENU ITEMS
router.get('/:id/items', getMenuItems);

router.post('/:id/items', createMenuItem);

router.put('/items/:id', updateMenuItem);

router.delete('/items/:id', deleteMenuItem);

router.put( '/:menuId/items/reorder', reorderMenuItems );
module.exports = router;
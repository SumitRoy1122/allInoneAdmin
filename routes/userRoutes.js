const express = require('express');

const router = express.Router();

const {
    login,
    getUsers,
    getUser,
    registerUser,
    updateUser,
    deleteUser,
    generatePassword,
    uploadAvatar
} = require('../controllers/userController');


router.post('/login', login);


// Users
router.get('/', getUsers);

router.get('/:id', getUser);

router.post('/', registerUser);

router.put('/:id', updateUser);

router.delete('/:id', deleteUser);
router.get('/generatepassword/:name', generatePassword);
router.post(
    '/upload-avatar',
    uploadAvatar
);

module.exports = router;
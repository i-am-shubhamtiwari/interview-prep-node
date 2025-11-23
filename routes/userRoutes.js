const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

//Register a new user
router.post('/register', userController.registerUser);

//Login a user
router.post('/login', userController.loginUser);

//Get user profile
router.get('/profile/:userId', userController.getUserProfile);

//Update user profile
router.put('/profile/:userId', userController.updateUserProfile);

//Delete a user
router.delete('/:userId', userController.deleteUser);

module.exports = router;
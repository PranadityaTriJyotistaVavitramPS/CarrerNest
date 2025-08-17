const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const authenticate = require('../middleware/authenticate')


router.post('/register',userController.uploadProfilePicture, userController.register);
router.post('/login', userController.login);
router.put('/updateProfile',authenticate,userController.uploadCV, userController.updateProfileData)
router.get('/userInfo',authenticate,userController.getUserInfo)

module.exports = router
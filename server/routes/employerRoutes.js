const express = require('express');
const router = express.Router();
const employerController = require('../controller/employerController');
const authenticate = require('../middleware/authenticate')

router.post('/makeAJob', authenticate, employerController.addJob);
router.post('/makeAnEvent', authenticate,employerController.addEvent);

module.exports = router
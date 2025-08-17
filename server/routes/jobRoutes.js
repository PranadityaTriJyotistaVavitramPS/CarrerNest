const express = require('express');
const router = express.Router();
const jobController = require('../controller/jobController');
const authenticate = require('../middleware/authenticate');

router.get('/getAllJobs',jobController.getAllJobs)

module.exports = router
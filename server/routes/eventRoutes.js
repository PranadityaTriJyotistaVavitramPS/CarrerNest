const express = require('express');
const router = express.Router();
const eventController = require('../controller/eventController');

router.get('/getAllEvent', eventController.getAllEvents);


module.exports = router
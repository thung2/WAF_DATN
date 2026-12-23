const router = require('express').Router();

const detectController = require('../controllers/detect.controller');

router.post('/', detectController.detect);

module.exports = router;
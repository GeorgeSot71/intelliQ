const express = require('express');
const getsessionanswersController = require('../controllers/getsessionanswers');
const router = express.Router();

router.get("/:questionnaireID/:sessionID", getsessionanswersController.getsessionanswers);

module.exports = router;
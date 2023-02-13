const express = require('express');
const getanswertextController = require('../controllers/getanswertext');
const router = express.Router();

router.get("/:questionnaireID/:sessionID/:optID", getanswertextController.getanswertext);


module.exports = router;
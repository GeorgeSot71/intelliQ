// This file describes every route that getanswertext can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const express = require('express');
const getanswertextController = require('../controllers/getanswertext');
const router = express.Router();

// getanswertext route
router.get("/:questionnaireID/:sessionID/:optID", getanswertextController.getanswertext);


module.exports = router;

// more info about implemantion in controllers
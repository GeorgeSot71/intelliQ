// This file describes every route that getsessionanswers can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const express = require('express');
const getsessionanswersController = require('../controllers/getsessionanswers');
const router = express.Router();

// getsessionanswers route
router.get("/:questionnaireID/:sessionID", getsessionanswersController.getsessionanswers);

module.exports = router;

// more info about implemantion in controllers
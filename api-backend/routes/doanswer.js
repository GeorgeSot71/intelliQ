// This file describes every route that doanswer can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const express = require('express');
const doanswerController = require('../controllers/doanswer');
const router = express.Router();

// do answer route
router.post("/:questionnaireID/:questionID/:sessionID/:optionID", doanswerController.doanswer);

module.exports = router;

// more info about implemantion in controllers
// This file describes every route that questionnaire can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

// questionnaire route
router.get("/:questionnaireID", questionnaireController.showQuestionnaire);

module.exports = router;

// more info about implemantion in controllers
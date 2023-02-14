// This file describes every route that getquestionanswers can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const getquestionanswersController = require("../controllers/getquestionanswers.js");
const express = require('express');
const router = express.Router();

// getquestionanswers route
//return chosens of a specified questions
router.get("/:questionnaireID/:questionID", getquestionanswersController.findAllChosenforQuestion);


module.exports = router;

// more info about implemantion in controllers
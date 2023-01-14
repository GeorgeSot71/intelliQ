const getquestionanswersController = require("../controllers/getquestionanswers.js");
const express = require('express');
const router = express.Router();

//return chosens of a specified questions
router.get("/:questionnaireID/:questionID", getquestionanswersController.findAllChosenforQuestion);


module.exports = router;
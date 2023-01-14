const questionsController = require("../controllers/questions.js");
const express = require('express');
const router = express.Router();

//search a question qith specified questionnaireID and qID
router.get("/:questionnaireID/:questionID", questionsController.findAllforQuestion);

//return chosens of a specified questions
router.get("/getquestionanswers/:questionnaireID/:questionID", questionsController.findAllChosenforQuestion);


module.exports = router;
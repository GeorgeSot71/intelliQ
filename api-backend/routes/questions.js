// This file describes every route that questions can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const questionsController = require("../controllers/questions.js");
const express = require('express');
const router = express.Router();

//search a question qith specified questionnaireID and qID
router.get("/:questionnaireID/:questionID", questionsController.findAllforQuestion);


module.exports = router;

// more info about implemantion in controllers
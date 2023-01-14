const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

router.get("/:questionnaireID", questionnaireController.showQuestionnaire);
//router.get("/delete/:id", questionnaireController.delete);

module.exports = router;
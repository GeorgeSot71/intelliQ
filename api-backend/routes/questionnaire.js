const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

router.get("/questionnaire/:questionnaireID", questionnaireController.retrieve);
router.get("/delete/:id", questionnaireController.delete);

module.exports = router;
const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

router.get("/insert", questionnaireController.create);
router.get("/delete/:id", questionnaireController.delete);

module.exports = router;
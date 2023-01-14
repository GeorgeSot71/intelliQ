const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

router.post("/insert", questionnaireController.create);
router.delete("/delete/:id", questionnaireController.delete);

module.exports = router;
const express = require('express');
const questionnaireController = require('../controllers/questionnaire');
const router = express.Router();

router.post("/", questionnaireController.create);
router.delete("/:id", questionnaireController.delete);

module.exports = router;
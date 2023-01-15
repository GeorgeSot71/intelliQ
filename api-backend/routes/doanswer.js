const express = require('express');
const doanswerController = require('../controllers/doanswer');
const router = express.Router();

router.post("/:questionnaireID/:questionID/:sessionID/:optionID", doanswerController.doanswer);

module.exports = router;
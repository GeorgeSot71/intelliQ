const express = require('express');
const admin_gController = require('../controllers/admin_g');
const router = express.Router();

router.post("/resetall", admin_gController.resetall);
router.post("/questionnaire_upd", admin_gController.importquestionnaire);

module.exports = router;
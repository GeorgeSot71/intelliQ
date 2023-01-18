const adminController = require("../controllers/admin.js");
const express = require('express');
const router = express.Router();

router.get("/healthcheck", adminController.healthcheck);
router.post("/resetq/:questionnaireID", adminController.delete);
router.post("/resetall", adminController.resetall);
router.post("/questionnaire_upd", adminController.importquestionnaire);
router.get("/getstatistics/:questionnaireID", adminController.statistics);

module.exports = router;
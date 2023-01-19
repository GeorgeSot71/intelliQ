const adminController = require("../controllers/admin.js");
const express = require('express');
const router = express.Router();

const multer = require('multer');
const upload = multer();

router.get("/healthcheck", adminController.healthcheck);
router.post("/resetq/:questionnaireID", adminController.delete);
router.post("/resetall", adminController.resetall);
router.post("/questionnaire_upd", upload.single('file'),adminController.importquestionnaire);
router.get("/getstatistics/:questionnaireID", adminController.statistics);

module.exports = router;
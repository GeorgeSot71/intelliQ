// This file describes every route that admin can support
// its router.get or router.post redirects the call to a function in 
// controllers folder. The function is called by the second parameter in
// router.get(1st parameter, 2nd parameter);

const adminController = require("../controllers/admin.js");
const express = require('express');
const router = express.Router();

const multer = require('multer');
const upload = multer();

//healthcheck route
router.get("/healthcheck", adminController.healthcheck);
// reset questionnaire route
router.post("/resetq/:questionnaireID", adminController.delete);
// reset all route
router.post("/resetall", adminController.resetall);
// questionnaire_upd (importing questionnaire) route
router.post("/questionnaire_upd", upload.single('file'),adminController.importquestionnaire);
// getstatistics route
router.get("/getstatistics/:questionnaireID", adminController.statistics);

module.exports = router;

// more info about implemantion in controllers
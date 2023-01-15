const admin_mController = require("../controllers/admin_m.js");
const express = require('express');
const router = express.Router();

router.get("/healthcheck", admin_mController.healthcheck);
router.post("/resetq/:questionnaireID", admin_mController.delete);

module.exports = router;
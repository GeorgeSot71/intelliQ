const express = require('express');
const optionsController = require('../controllers/options');
const router = express.Router();

router.post("/", optionsController.create);
//router.delete("/:id", optionsController.delete);


module.exports = router;
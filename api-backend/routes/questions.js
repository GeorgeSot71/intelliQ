const questionsController = require("../controllers/questions.js");
const express = require('express');
const router = require("express").Router();

//create table
router.post("/", questionsController.create);

//the rest of the endpoints

module.exports = router;
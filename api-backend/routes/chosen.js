const chosenController = require("../controllers/chosen.js");
const express = require('express');
const router = require("express").Router();

//create table
router.post("/", chosenController.create);

//the rest of the endpoints

module.exports = router;

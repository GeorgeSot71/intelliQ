const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const Sequelize = require('sequelize');
const op = Sequelize.Op;

//Retrieve Questionnaire info
exports.retrieve = (req, res) => {
    if (!req.body.questionnaireID) {
        res.status(400).json({
        message: "Please enter questionnaireID "
    });
    return;
    }

  const questionnaire = {
    questionnaireID: req.body.questionnaireID, //auto tha figei
    questionnaireTitle: req.body.questionnaireTitle
  };

  models.questionnaires.(questionnaire)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Error occurred while creating the Questionnaire."
      });
    });
};
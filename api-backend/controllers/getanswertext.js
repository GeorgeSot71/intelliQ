const db = require("../models");
const sequelize = db.sequelize;
var initModels = require("../models/init-models").initModels;
var models = initModels(sequelize);
const sendResponse = require('../auxilary/checkSendFormat');
const Sequelize = require('sequelize');
const op = Sequelize.Op;

exports.getanswertext = (req, res) => {

  models.chosens.findOne({
    where: {
      optID: req.params.optID,
      sessionID: req.params.sessionID,
      questionnaireID: req.params.questionnaireID,
    },
    attributes:['answertext'],
  })
  .then(data =>{
    res.status(200).json(data);
  })
  .catch(err => {
    res.status(500).json({
          status: "Failed to find the open string answer related to that optID",
          reason: err.message,
    });
  });
};